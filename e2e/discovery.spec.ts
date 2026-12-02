import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const fictionalPlayers = [
  {
    user_id: "10000000-0000-0000-0000-000000000001",
    display_name: "Mira Kask",
    primary_city: "Tallinn",
    short_bio: "Fictional relaxed recreational player.",
    updated_at: "2026-11-30T12:00:00Z",
    sports: [
      { sport: "Badminton", skillLevel: "Beginner" },
      { sport: "Table Tennis", skillLevel: "Intermediate" },
    ],
    opted_in_contacts: [
      { kind: "Instagram", value: "mira-fictional" },
    ],
    total_count: 1,
  },
];

async function mockDiscovery(page: Page) {
  await page.route(
    "**/rest/v1/rpc/search_public_players",
    async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(fictionalPlayers),
      });
    },
  );
  await page.route(
    "**/rest/v1/rpc/get_public_player_profile",
    async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([fictionalPlayers[0]]),
      });
    },
  );
}

async function expectNoSeriousOrCriticalAxe(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations.filter(
      (violation) =>
        violation.impact === "serious" || violation.impact === "critical",
    ),
  ).toEqual([]);
}

test("M3 discovery shows fictional cards and filters", async ({ page }) => {
  await mockDiscovery(page);
  await page.goto("/players");

  await expect(
    page.getByRole("heading", { name: "Find a player" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Mira Kask" })).toBeVisible();
  await expect(page.getByText("1 match")).toBeVisible();

  await page.getByLabel("Tallinn").check();
  await page.getByLabel("Badminton").check();
  await page.getByLabel("Beginner").check();
  await expect(page.getByRole("link", { name: "Mira Kask" })).toBeVisible();

  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.getByLabel("Search display name")).toHaveValue("");
});

test("M3 public profile shows opt-in contacts only", async ({ page }) => {
  await mockDiscovery(page);
  await page.goto("/players/10000000-0000-0000-0000-000000000001");

  await expect(
    page.getByRole("heading", { name: "Mira Kask" }),
  ).toBeVisible();
  await expect(page.getByText("Instagram: mira-fictional")).toBeVisible();
  await expect(page.getByText("Phone:")).not.toBeVisible();
  await expect(page.getByText("Last profile update:")).toBeVisible();
});

test("M3 discovery is accessible at desktop and mobile", async ({ page }) => {
  await mockDiscovery(page);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/players");
  await expect(page.getByRole("link", { name: "Mira Kask" })).toBeVisible();
  await expectNoSeriousOrCriticalAxe(page);

  await page.setViewportSize({ width: 360, height: 800 });
  await expect(page.getByRole("link", { name: "Mira Kask" })).toBeVisible();
  await expectNoSeriousOrCriticalAxe(page);
  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
});

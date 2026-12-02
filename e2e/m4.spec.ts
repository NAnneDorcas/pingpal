import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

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

test("protected messaging routes redirect signed-out visitors", async ({
  page,
}) => {
  await page.goto("/inbox");
  await expect(
    page.getByRole("heading", { name: "Log in to PingPal" }),
  ).toBeVisible();

  await page.goto("/inbox/fictional-conversation");
  await expect(
    page.getByRole("heading", { name: "Log in to PingPal" }),
  ).toBeVisible();

  await page.goto("/admin/reports");
  await expect(
    page.getByRole("heading", { name: "Log in to PingPal" }),
  ).toBeVisible();
});

test("public profile Message action routes unauthenticated visitors to login", async ({
  page,
}) => {
  await page.route(
    "**/rest/v1/rpc/get_public_player_profile",
    async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            user_id: "10000000-0000-0000-0000-000000000001",
            display_name: "Mira Kask",
            primary_city: "Tallinn",
            short_bio: "Fictional M4 test player.",
            updated_at: "2026-12-02T12:00:00Z",
            sports: [
              { sport: "Badminton", skillLevel: "Beginner" },
            ],
            opted_in_contacts: [],
          },
        ]),
      });
    },
  );

  await page.goto("/players/10000000-0000-0000-0000-000000000001");
  await expect(
    page.getByRole("heading", { name: "Mira Kask" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Message" }).click();
  await expect(
    page.getByRole("heading", { name: "Log in to PingPal" }),
  ).toBeVisible();
});

test("protected messaging routes are accessible at mobile width", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/inbox");
  await expect(
    page.getByRole("heading", { name: "Log in to PingPal" }),
  ).toBeVisible();
  await expectNoSeriousOrCriticalAxe(page);

  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
});

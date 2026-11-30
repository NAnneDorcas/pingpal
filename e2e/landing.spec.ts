import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function expectNoSeriousOrCriticalAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  const seriousOrCritical = results.violations.filter(
    (violation) => violation.impact === "serious" || violation.impact === "critical",
  );
  expect(seriousOrCritical).toEqual([]);
}

test("landing page presents PingPal's approved scope", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Find your next playing partner.",
    }),
  ).toBeVisible();
  await expect(page.getByText("Tallinn · Riga · Vilnius · Helsinki")).toBeVisible();
  await expect(
    page.getByText(
      "Supported sports: Table Tennis, Tennis, Badminton, Padel, and Pickleball.",
    ),
  ).toBeVisible();
});

test("mobile navigation opens and its deferred destinations are honest", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("link", { name: "Discover" }).click();

  await expect(
    page.getByRole("heading", {
      name: "Player discovery is planned for a later milestone",
    }),
  ).toBeVisible();
});

test("landing page has no horizontal overflow at approved viewports", async ({
  page,
}) => {
  await page.goto("/");

  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));

    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  }
});

test("landing page has no serious or critical axe violations", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");

  await expectNoSeriousOrCriticalAxeViolations(page);
});

test("mobile landing page is accessible with navigation closed and open", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");

  const menuButton = page.locator('button[aria-controls="mobile-navigation"]');
  const mobileNavigation = page.locator("#mobile-navigation");
  const discoverLink = mobileNavigation.getByRole("link", { name: "Discover" });

  await expect(mobileNavigation).toHaveCount(1);
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await expect(discoverLink).toBeHidden();

  await menuButton.focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Explore players" })).toBeFocused();
  await expectNoSeriousOrCriticalAxeViolations(page);

  await menuButton.click();
  await expect(menuButton).toHaveAttribute("aria-expanded", "true");
  await expect(discoverLink).toBeVisible();
  await expectNoSeriousOrCriticalAxeViolations(page);
});

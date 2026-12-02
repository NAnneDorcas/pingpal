import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function expectNoSeriousOrCriticalAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  const violations = results.violations.filter(
    (violation) => violation.impact === "serious" || violation.impact === "critical",
  );
  expect(violations).toEqual([]);
}

test("registration form exposes validation and 18+ declaration", async ({ page }) => {
  await page.goto("/register");

  await expect(
    page.getByRole("heading", { name: "Create your PingPal account" }),
  ).toBeVisible();
  const adultDeclaration = page.getByRole("checkbox", {
    name: "I confirm that I am 18 or older.",
  });
  await expect(adultDeclaration).not.toBeChecked();

  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await expect(page.getByText("Confirm that you are 18 or older.")).toBeVisible();
  await expectNoSeriousOrCriticalAxeViolations(page);
});

test("login page handles a mocked authentication rejection safely", async ({ page }) => {
  let authRequestCount = 0;
  await page.route("**/auth/v1/token**", async (route) => {
    authRequestCount += 1;
    await route.fulfill({
      status: 400,
      contentType: "application/json",
      body: JSON.stringify({
        code: "invalid_credentials",
        msg: "Invalid login credentials",
      }),
    });
  });

  await page.goto("/login");

  await page.getByLabel("Email").fill("fictional@example.test");
  await page.getByLabel("Password").fill("123456789012");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByRole("alert")).toHaveText("Email or password was not accepted.");
  expect(authRequestCount).toBe(1);
  await expectNoSeriousOrCriticalAxeViolations(page);
});

test("protected profile route redirects anonymous visitors to login", async ({ page }) => {
  await page.goto("/profile");
  await expect(page).toHaveURL(/\/login$/);
});

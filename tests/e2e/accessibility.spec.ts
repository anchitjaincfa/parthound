import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
async function expectAccessible(page: Page, label: string) {
  const results = await new AxeBuilder({ page: page as never })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  if (results.violations.length) {
    await test.info().attach(`axe-${label}.json`, {
      body: JSON.stringify(results.violations, null, 2),
      contentType: "application/json"
    });
  }
  expect(results.violations.filter(({ impact }) =>
    impact === "critical" || impact === "serious"
  )).toEqual([]);
}
test("landing and hydrated inventory are accessible", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("main")).toBeVisible();
  await expectAccessible(page, "landing");
  await page.getByRole("link", { name: /open|try|demo/i }).first().click();
  await expect(page.getByRole("heading", { name: /inventory|parts/i })).toBeVisible();
  await expectAccessible(page, "inventory");
});
test("capture form and error state are accessible", async ({ page }) => {
  await page.goto("/capture");
  await expect(page.getByRole("heading", { name: /capture|add|log/i })).toBeVisible();
  await expectAccessible(page, "capture");
  await page.getByRole("button", { name: "Whirlpool Drain Pump" }).click();
  await page.getByTestId("part-name").fill("");
  await page.getByTestId("save-part").click();
  await expect(page.getByRole("alert").first()).toBeVisible();
  await expectAccessible(page, "capture-error");
});
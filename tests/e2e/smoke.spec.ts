import { expect, test } from "@playwright/test";
test("landing explains local storage and opens inventory", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.getByTestId("device-only-disclosure")).toContainText(/stored|saved/i);
  await page.getByRole("link", { name: /open|try|demo/i }).first().click();
  await expect(page).toHaveURL(/\/(inventory|dashboard|app)/);
  await expect(page.getByRole("heading", { name: /inventory|parts/i })).toBeVisible();
});
test("missing deep link fails safely", async ({ page }) => {
  await page.goto("/parts/not-on-this-device");
  await expect(page.getByText(/not on this device|part not found/i)).toBeVisible();
});
test("desktop primary action is keyboard reachable", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toBeVisible();
});

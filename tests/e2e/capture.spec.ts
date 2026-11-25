import { expect, test } from "@playwright/test";
const svgScript = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');
const png1x1 = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9Z4m8AAAAASUVORK5CYII=", "base64");

for (const unsafeFile of [
  { label: "plain SVG", name: "part.svg", mimeType: "image/svg+xml" },
  { label: "SVG renamed as PNG", name: "part.png", mimeType: "image/png" }
]) {
  test(`rejects ${unsafeFile.label} by signature`, async ({ page }) => {
    await page.goto("/capture");
    await page.getByTestId("capture-input").setInputFiles({
      ...unsafeFile,
      buffer: svgScript
    });
    await expect(page.getByTestId("capture-error")).toContainText(/unsupported/i);
    await expect(page.getByTestId("simulated-suggestion")).toHaveCount(0);
  });
}

test("labels simulation and sends no cross-origin writes", async ({ page }) => {
  const externalWrites: string[] = [];
  page.on("request", (request) => {
    if (!["POST", "PUT", "PATCH", "DELETE"].includes(request.method())) return;
    if (new URL(request.url()).origin !== new URL(page.url()).origin) externalWrites.push(request.url());
  });
  await page.goto("/capture");
  await page.getByTestId("capture-input").setInputFiles({
    name: "unknown-part.png", mimeType: "image/png", buffer: png1x1
  });
  await expect(page.getByTestId("simulated-suggestion")).toContainText(/simulated/i);
  expect(externalWrites).toEqual([]);
});

test("renders hostile names as literal text", async ({ page }) => {
  await page.goto("/capture");
  await page.getByRole("button", { name: "Whirlpool Drain Pump" }).click();
  await page.getByTestId("part-name").fill("<img src=x onerror=window.__xss=1>");
  await page.getByTestId("location-input").fill("T-1");
  await page.getByTestId("save-part").click();
  await expect(page.getByTestId("saved-part-name")).toContainText("<img src=x");
  expect(await page.evaluate(() => (window as typeof window & { __xss?: number }).__xss)).toBeUndefined();
});

test("unknown image follows deterministic low-confidence path", async ({ page }) => {
  await page.goto("/capture?testScenario=low-confidence");
  await page.getByTestId("capture-input").setInputFiles({
    name: "unknown.png", mimeType: "image/png", buffer: png1x1
  });
  await expect(page.getByTestId("confidence-band")).toHaveAttribute("data-band", "low");
  await expect(page.getByTestId("review-queue-indicator")).toBeVisible();
});

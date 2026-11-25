import { expect, test } from "@playwright/test";
const svgScript = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');
const png1x1 = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9Z4m8AAAAASUVORK5CYII=", "base64");

test("rejects SVG signatures even when renamed", async ({ page }) => {
  await page.goto("/capture");
  const input = page.getByTestId("capture-input");
  for (const file of [
    { name: "part.svg", mimeType: "image/svg+xml", buffer: svgScript },
    { name: "part.png", mimeType: "image/png", buffer: svgScript }
  ]) {
    await input.setInputFiles(file);
    await expect(page.getByRole("alert")).toContainText(/unsupported|jpeg|png|webp/i);
  }
});

test("labels simulation and sends no cross-origin writes", async ({ page }) => {
  const externalWrites: string[] = [];
  page.on("request", (request) => {
    if (!["POST", "PUT", "PATCH"].includes(request.method())) return;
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
  await page.getByLabel(/part name|name/i).fill("<img src=x onerror=window.__xss=1>");
  await page.getByLabel(/location|shelf|bin/i).first().fill("T-1");
  await page.getByTestId("save-part").click();
  await expect(page.getByText("<img src=x onerror=window.__xss=1>")).toBeVisible();
  expect(await page.evaluate(() => (window as typeof window & { __xss?: number }).__xss)).toBeUndefined();
});

test("unknown image follows deterministic low-confidence path", async ({ page }) => {
  await page.goto("/capture?testScenario=low-confidence");
  await page.getByTestId("capture-input").setInputFiles({
    name: "unknown.png", mimeType: "image/png", buffer: png1x1
  });
  await expect(page.getByTestId("confidence-band")).toContainText(/low/i);
  await expect(page.getByTestId("review-queue-indicator")).toBeVisible();
});

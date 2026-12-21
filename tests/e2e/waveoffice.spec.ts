import { test, expect, type Page } from "@playwright/test";

const canvasName =
  "3D view of the TaskWavePH WaveOffice with AI agents and Wavemakers walking between rooms";

async function openOffice(page: Page) {
  await page.goto("/");
  await page
    .getByRole("complementary", { name: "Cookie notice", exact: true })
    .getByRole("button", { name: "Got it", exact: true })
    .click();
  await page.locator("#waveoffice").scrollIntoViewIfNeeded();
}

test("the 3D office loads near the viewport and its controls work", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openOffice(page);
  const office = page.locator("#waveoffice");
  const canvas = office.getByRole("img", { name: canvasName });
  // three.js is a separate chunk; allow for a slow download under load.
  await expect(canvas).toBeVisible({ timeout: 15_000 });
  await expect
    .poll(() => canvas.evaluate((node) => (node as HTMLCanvasElement).width))
    .toBeGreaterThan(0);
  for (const name of ["Zoom in", "Zoom out", "Reset view"])
    await office.getByRole("button", { name }).click();
  await expect(office.getByText("Live · 10 on the floor")).toBeVisible();
  expect(errors).toEqual([]);
});

test("scrolling over the 3D office scrolls the page instead of zooming", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openOffice(page);
  const canvas = page.getByRole("img", { name: canvasName });
  await expect(canvas).toBeVisible({ timeout: 15_000 });
  const box = (await canvas.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 400);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(before + 100);
});

test("reduced motion shows the static floor view instead of 3D", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openOffice(page);
  const office = page.locator("#waveoffice");
  await expect(
    office.getByRole("link", { name: /^Franzh, AI agent/ }),
  ).toBeVisible();
  await expect(office.locator("canvas")).toHaveCount(0);
});

test("without WebGL the static floor view remains", async ({ page }) => {
  await page.addInitScript(() => {
    const proto = HTMLCanvasElement.prototype as unknown as {
      getContext(
        this: HTMLCanvasElement,
        type: string,
        ...rest: unknown[]
      ): unknown;
    };
    const original = proto.getContext;
    proto.getContext = function (type, ...rest) {
      if (type.startsWith("webgl")) return null;
      return original.call(this, type, ...rest);
    };
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openOffice(page);
  const office = page.locator("#waveoffice");
  await page.waitForTimeout(1000);
  await expect(
    office.getByRole("link", { name: /^Franzh, AI agent/ }),
  ).toBeVisible();
  await expect(office.locator("canvas")).toHaveCount(0);
});

test.describe("touch", () => {
  test.use({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });

  test("a vertical swipe over the 3D office scrolls the page", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await openOffice(page);
    const canvas = page.getByRole("img", { name: canvasName });
    await expect(canvas).toBeVisible({ timeout: 15_000 });
    await canvas.scrollIntoViewIfNeeded();
    const box = (await canvas.boundingBox())!;
    const x = box.x + box.width / 2;
    const startY = box.y + box.height * 0.8;
    const before = await page.evaluate(() => window.scrollY);
    const cdp = await page.context().newCDPSession(page);
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", y: number) =>
      cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: type === "touchEnd" ? [] : [{ x, y }],
      });
    await touch("touchStart", startY);
    for (let step = 1; step <= 10; step++)
      await touch("touchMove", startY - step * 25);
    await touch("touchEnd", startY - 250);
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(before + 100);
  });
});

test("the 3D bubble is not re-announced to screen readers", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openOffice(page);
  await expect(page.getByRole("img", { name: canvasName })).toBeVisible({
    timeout: 15_000,
  });
  // Meet the team carries the same details; the moving bubble stays visual only.
  await expect(page.getByTestId("office-bubble")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
});

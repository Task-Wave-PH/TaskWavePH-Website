import { test, expect, type Page } from "@playwright/test";

const canvasName =
  "3D view of the TaskWavePH WaveOffice with AI agents and Wavemakers walking between rooms";

// CI runners draw WebGL in software, which can block the page for several seconds
// while the first frames render. Allow for that; the checks are unchanged.
test.setTimeout(90_000);
const slowRender = { timeout: 30_000 };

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
  await expect(canvas).toBeVisible(slowRender);
  await expect
    .poll(
      () => canvas.evaluate((node) => (node as HTMLCanvasElement).width),
      slowRender,
    )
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
  await expect(canvas).toBeVisible(slowRender);
  const box = (await canvas.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 400);
  await expect
    .poll(() => page.evaluate(() => window.scrollY), slowRender)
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
    await expect(canvas).toBeVisible(slowRender);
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
      .poll(() => page.evaluate(() => window.scrollY), slowRender)
      .toBeGreaterThan(before + 100);
  });
});

test("the 3D bubble is not re-announced to screen readers", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openOffice(page);
  await expect(page.getByRole("img", { name: canvasName })).toBeVisible(
    slowRender,
  );
  // Meet the team carries the same details; the moving bubble stays visual only.
  await expect(page.getByTestId("office-bubble")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
});

/** Records WebGL contexts so tests can check that they are released. */
async function trackContexts(page: Page, { block2d = false } = {}) {
  await page.addInitScript((block) => {
    const contexts: WebGLRenderingContext[] = [];
    Object.assign(window, { glContexts: contexts });
    const proto = HTMLCanvasElement.prototype as unknown as {
      getContext(
        this: HTMLCanvasElement,
        type: string,
        ...rest: unknown[]
      ): unknown;
    };
    const original = proto.getContext;
    proto.getContext = function (type, ...rest) {
      if (block && type === "2d") return null;
      const context = original.call(this, type, ...rest);
      if (context && type.startsWith("webgl"))
        contexts.push(context as WebGLRenderingContext);
      return context;
    };
  }, block2d);
}
const liveContexts = (page: Page) =>
  page.evaluate(
    () =>
      (
        window as unknown as { glContexts: WebGLRenderingContext[] }
      ).glContexts.filter((context) => !context.isContextLost()).length,
  );

test("leaving the homepage releases every WebGL context", async ({ page }) => {
  await trackContexts(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openOffice(page);
  await expect(page.getByRole("img", { name: canvasName })).toBeVisible(
    slowRender,
  );
  // Only the office itself stays live; the support probe is released.
  await expect.poll(() => liveContexts(page), slowRender).toBe(1);
  await page
    .locator("footer")
    .getByRole("link", { name: "About TaskWavePH" })
    .filter({ visible: true })
    .click();
  await expect(page).toHaveURL(/\/about$/, slowRender);
  await expect.poll(() => liveContexts(page), slowRender).toBe(0);
});

test("a failed 3D start shows the floor view and releases WebGL", async ({
  page,
}) => {
  await trackContexts(page, { block2d: true });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openOffice(page);
  const contexts = () =>
    page.evaluate(
      () => (window as unknown as { glContexts: unknown[] }).glContexts.length,
    );
  // The probe, then the renderer whose scene build fails.
  await expect.poll(contexts, slowRender).toBeGreaterThan(1);
  await expect(
    page
      .locator("#waveoffice")
      .getByRole("link", { name: /^Franzh, AI agent/ }),
  ).toBeVisible();
  await expect.poll(() => liveContexts(page), slowRender).toBe(0);
});

test("choosing an agent in Meet the team highlights them in the 3D office", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openOffice(page);
  await expect(page.getByRole("img", { name: canvasName })).toBeVisible(
    slowRender,
  );
  const bubble = page.getByTestId("office-bubble");
  await expect(bubble).toHaveText("");
  await page.getByRole("button", { name: /Cassy/ }).first().click();
  await expect(bubble).toContainText("Cassy", slowRender);
});

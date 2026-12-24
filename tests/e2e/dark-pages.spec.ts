import { test, expect, type Page } from "@playwright/test";

const pages = [
  "/",
  "/areas-of-work",
  "/how-it-works",
  "/waveoffice",
  "/ai-video",
  "/wavemakers",
  "/about",
  "/careers",
  "/apply",
  "/business-enquiry",
  "/privacy",
  "/terms",
  "/no-such-page",
];

/** Visible text whose computed contrast misses WCAG AA. */
const lowContrast = (page: Page) =>
  page.evaluate(() => {
    const ctx = document.createElement("canvas").getContext("2d", {
      willReadFrequently: true,
    })!;
    const rgba = (value: string) => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = value;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      return [r, g, b, a / 255];
    };
    const over = (top: number[], base: number[]) =>
      [0, 1, 2].map((i) => top[i] * top[3] + base[i] * (1 - top[3]));
    const lum = (rgb: number[]) => {
      const [r, g, b] = rgb.map((v) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const background = (start: Element) => {
      const layers: number[][] = [];
      for (let n: Element | null = start; n; n = n.parentElement) {
        const color = rgba(getComputedStyle(n).backgroundColor);
        if (color[3] > 0) layers.push(color);
        if (color[3] === 1) break;
      }
      return layers.reverse().reduce((b, l) => over(l, b), [255, 255, 255]);
    };
    return [...document.body.querySelectorAll("*")]
      .filter(
        (el) =>
          [...el.childNodes].some(
            (n) => n.nodeType === 3 && n.textContent!.trim(),
          ) &&
          el.checkVisibility() &&
          !el.closest(
            "[aria-hidden=true], [role=img], script, style, noscript, :disabled",
          ),
      )
      .map((el) => {
        const style = getComputedStyle(el);
        const bg = background(el);
        const [x, y] = [lum(over(rgba(style.color), bg)), lum(bg)];
        const size = parseFloat(style.fontSize);
        const large = size >= 24 || (size >= 18.66 && +style.fontWeight >= 700);
        return {
          text: el.textContent!.trim().slice(0, 40),
          ratio: +((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(
            2,
          ),
          need: large ? 3 : 4.5,
        };
      })
      .filter((item) => item.ratio < item.need);
  });

for (const path of pages) {
  test(`${path} uses the dark style with readable text`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(10, 29, 59)",
    );
    await expect(
      page.getByRole("img", { name: "TaskWavePH", exact: true }).first(),
    ).toHaveAttribute("src", /taskwaveph-logo-on-dark/);
    expect(await lowContrast(page)).toEqual([]);
  });
}

test("form errors stay readable on the dark style", async ({ page }) => {
  await page.goto("/business-enquiry");
  await page.locator("main form").locator('button[type="submit"]').click();
  await expect(page.locator('[aria-invalid="true"]').first()).toBeVisible();
  expect(await lowContrast(page)).toEqual([]);
});

test("menus that open above the page use the dark style", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.getByRole("dialog")).toHaveCSS(
    "background-color",
    "rgb(10, 29, 59)",
  );
  expect(await lowContrast(page)).toEqual([]);
});

test("content pages carry the moving wave", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/about");
  await expect(page.locator("main .home-wave")).toHaveCount(3);
  await expect(page.locator("main .home-wave").first()).toHaveCSS(
    "animation-name",
    "home-wave",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("main .home-wave").first()).toHaveCSS(
    "animation-name",
    "none",
  );
});

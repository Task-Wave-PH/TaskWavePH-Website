import { test, expect, type Page } from "@playwright/test";

const query =
  "source=cite&campaign=job-fair-2026&utm_source=qr&utm_medium=print&utm_campaign=october";

async function dismissCookies(page: Page) {
  await page
    .getByRole("complementary", { name: "Cookie notice", exact: true })
    .getByRole("button", { name: "Got it", exact: true })
    .click();
}

test("client CTAs keep only allowlisted tracking and the home page sells AI services", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/?${query}&email=private@example.com`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Pay for progress.Not repetitive work.",
  );
  await expect(page.getByRole("link", { name: "Apply Now" })).toHaveCount(0);
  const enquiryLinks = page.locator('a[href^="/business-enquiry"]');
  // Header CTA, hero "Define your outcome", calculator CTA, plus footer links.
  expect(await enquiryLinks.count()).toBeGreaterThanOrEqual(3);
  for (const link of await enquiryLinks.all())
    await expect(link).toHaveAttribute("href", `/business-enquiry?${query}`);
  await expect(
    page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Work With Us" }),
  ).toBeVisible();
  for (const name of ["Define your outcome", "Send me my AI team plan"])
    await expect(page.getByRole("link", { name })).toBeVisible();
  await expect(page.locator('a[href*="private@example.com"]')).toHaveCount(0);
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
  await expect(
    page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "TaskWavePH home", exact: true })
      .locator("img"),
  ).toHaveAttribute("src", /taskwaveph-logo-on-dark/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "http://localhost:3000",
  );
});

test("home anchors land below the sticky header and keep tracking", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/?${query}`);
  await dismissCookies(page);
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  for (const [label, id] of [
    ["AI Services", "services"],
    ["WaveOffice", "waveoffice"],
    ["AI Video", "video"],
    ["Wavemakers", "wavemakers"],
    ["How It Works", "how"],
  ] as const) {
    const link = nav.getByRole("link", { name: label, exact: true });
    await expect(link).toHaveAttribute("href", `/?${query}#${id}`);
    await link.click();
    await expect
      .poll(async () => (await page.locator(`#${id}`).boundingBox())?.y ?? -1)
      .toBeGreaterThanOrEqual(79);
  }
  await nav.getByRole("link", { name: "Careers", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`/careers\\?${query}$`));
});

test("other pages keep the standard navigation and skip link", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/about");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  for (const [label, path] of [
    ["AI Services", "/areas-of-work"],
    ["How It Works", "/how-it-works"],
    ["Careers", "/careers"],
    ["About", "/about"],
    ["Home", "/"],
  ]) {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: label, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    if (path === "/") break;
  }
});

test("brand images and local fonts load; the hero CTA fits on mobile", async ({
  page,
}) => {
  const externalFontRequests: string[] = [];
  page.on("request", (request) => {
    if (/fonts\.(googleapis|gstatic)\.com/.test(request.url()))
      externalFontRequests.push(request.url());
  });
  await page.setViewportSize({ width: 360, height: 850 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(
    page.getByRole("link", { name: "Step inside our AI office" }),
  ).toBeInViewport();
  await page.locator("footer").scrollIntoViewIfNeeded();
  for (const image of await page.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty("complete", true);
    expect(
      await image.evaluate((node) => (node as HTMLImageElement).naturalWidth),
    ).toBeGreaterThan(0);
  }
  expect(
    await page.evaluate(() => getComputedStyle(document.body).fontFamily),
  ).toContain("poppins");
  expect(externalFontRequests).toEqual([]);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
});

test("the savings calculator updates and explains when there are no savings", async ({
  page,
}) => {
  await page.goto("/");
  await dismissCookies(page);
  const now = page.getByTestId("calc-now");
  await expect(now).toHaveText("$7,833");
  await expect(page.getByText("$32,400", { exact: true })).toBeVisible();
  await page.getByLabel("People doing repetitive work").fill("10");
  await expect(now).toHaveText("$15,333");
  await page.getByLabel("Monthly cost per person (USD)").fill("400");
  await page.getByLabel("How much of their work is repetitive?").fill("10");
  await expect(
    page.getByText(/^At this size, AI agents may not cut your costs yet\./),
  ).toBeVisible();
  await expect(page.getByText("YOU COULD SAVE EACH YEAR")).toHaveCount(0);
});

test("the video pipeline can be paused and stepped manually", async ({
  page,
}) => {
  await page.goto("/#video");
  await dismissCookies(page);
  const pipeline = page.locator("#video");
  await pipeline
    .getByRole("button", { name: /Voice, visuals and edit/ })
    .click();
  await expect(
    pipeline.getByRole("button", { name: /Voice, visuals and edit/ }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    pipeline.getByRole("heading", { name: "Voice, visuals and edit" }),
  ).toBeVisible();
  await expect(
    pipeline.getByRole("button", { name: "Play the full pipeline" }),
  ).toBeVisible();
  await page.waitForTimeout(3600);
  await expect(
    pipeline.getByRole("button", { name: /Voice, visuals and edit/ }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    pipeline.getByRole("img", {
      name: "Demo: a 16-second OneMiners short made by the AI Video Editor",
    }),
  ).toBeVisible();
  await expect(
    pipeline.getByText("#ad · Sponsored content for OneMiners"),
  ).toBeAttached();
});

test("reduced motion stops homepage animation and auto-advance", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#video");
  await dismissCookies(page);
  await page.waitForTimeout(3600);
  await expect(
    page
      .locator("#video")
      .getByRole("button", { name: /Research trending topics/ }),
  ).toHaveAttribute("aria-pressed", "true");
  expect(
    await page.evaluate(
      () =>
        document.getAnimations().filter((animation) => {
          const target = (animation.effect as KeyframeEffect | null)
            ?.target as Element | null;
          return !!target?.closest(".home-dark");
        }).length,
    ),
  ).toBe(0);
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
});

test("team members can be explored from the list and the office floor", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 850 });
  // The floor view is the 3D fallback under reduced motion.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await dismissCookies(page);
  const team = page.locator("#office");
  await expect(team.getByText("Drafting tomorrow’s schedule")).toBeVisible();
  await team.getByRole("button", { name: /^Cassy/ }).click();
  await expect(team.getByRole("button", { name: /^Cassy/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(team.getByText("Replying to new support tickets")).toBeVisible();
  await page
    .locator("#waveoffice")
    .getByRole("link", { name: /^Mabel, Wavemaker \(human\)/ })
    .click();
  await expect(
    team.getByText("Reviewing agent work before it goes to the client"),
  ).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
});

test("homepage content and enquiry links remain usable without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  try {
    const page = await context.newPage();
    await page.goto("/?source=no-js");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "AI Customer Support" }),
    ).toBeVisible();
    await expect(page.getByTestId("calc-now")).toHaveText("$7,833");
    await page.getByRole("link", { name: "Send me my AI team plan" }).click();
    await expect(page).toHaveURL(/\/business-enquiry\?source=no-js$/);
  } finally {
    await context.close();
  }
});

for (const width of [390, 1440]) {
  test(`first screen stays usable while fonts load at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    let release!: () => void;
    const fontsReady = new Promise<void>((resolve) => {
      release = resolve;
    });
    await page.route("**/*.woff2", async (route) => {
      await fontsReady;
      await route.continue();
    });
    try {
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(
        page.getByRole("link", { name: "Define your outcome" }),
      ).toBeVisible();
      await expect(
        page
          .getByRole("navigation", { name: "Main navigation" })
          .getByRole("link", { name: "TaskWavePH home", exact: true })
          .locator("img"),
      ).toHaveAttribute("fetchpriority", "high");
      release();
      await page.evaluate(() => document.fonts.ready);
      const fonts = await page.evaluate(() =>
        performance
          .getEntriesByType("resource")
          .map((entry) => entry.name)
          .filter((name) => /\.(ttf|woff2)(\?|$)/.test(name)),
      );
      expect(fonts.length).toBeGreaterThan(0);
      expect(fonts.every((name) => name.endsWith(".woff2"))).toBe(true);
    } finally {
      release();
    }
  });
}

test.describe("final review fixes", () => {
  test("selecting an agent on a narrow screen brings its details into view", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    // The floor view is the 3D fallback under reduced motion.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await dismissCookies(page);
    const team = page.locator("#office");
    const cassy = team.getByRole("button", { name: /^Cassy/ });
    await cassy.scrollIntoViewIfNeeded();
    await cassy.click();
    await expect(
      team.getByText("Replying to new support tickets"),
    ).toBeInViewport();
    await page
      .locator("#waveoffice")
      .getByRole("link", { name: /^Mabel, Wavemaker \(human\)/ })
      .click();
    await expect(
      team.getByText("Reviewing agent work before it goes to the client"),
    ).toBeInViewport();
  });

  test("pausing the demo stops its motion and no decorative loop runs forever", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/#video");
    await dismissCookies(page);
    const video = page.locator("#video");
    await video.getByRole("button", { name: "Pause the demo" }).click();
    const running = () =>
      page.evaluate(() =>
        document
          .getAnimations()
          .filter((animation) => {
            const target = (animation.effect as KeyframeEffect | null)
              ?.target as Element | null;
            return (
              !!target?.closest(".home-dark") &&
              // The section waves have their own control, tested below.
              !target.closest(".home-waves") &&
              animation.playState === "running" &&
              animation.effect?.getComputedTiming().iterations === Infinity
            );
          })
          .map((animation) =>
            ((animation.effect as KeyframeEffect).target as Element).className
              .toString()
              .slice(0, 40),
          ),
      );
    await expect.poll(running).toEqual([]);
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(running).toEqual([]);
  });

  test("the auto-playing pipeline does not announce every step", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/#video");
    await dismissCookies(page);
    const panel = page.locator("#video [aria-live]");
    await expect(panel).toHaveAttribute("aria-live", "off");
    await page
      .locator("#video")
      .getByRole("button", { name: "Pause the demo" })
      .click();
    await expect(panel).toHaveAttribute("aria-live", "polite");
  });

  test("text on blue and green homepage surfaces meets AA contrast", async ({
    page,
  }) => {
    await page.goto("/");
    const ratios = await page.evaluate(() => {
      const ctx = document.createElement("canvas").getContext("2d")!;
      // Normalise any CSS colour (rgb, oklab, …) to [r, g, b, a].
      const rgba = (value: string) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = value;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
        return [r, g, b, a / 255];
      };
      const over = (top: number[], base: number[]) =>
        [0, 1, 2].map((i) => top[i] * top[3] + base[i] * (1 - top[3]));
      const lum = ([r, g, b]: number[]) => {
        const c = [r, g, b].map((v) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
      };
      const bgOf = (node: Element | null): number[] => {
        const layers: number[][] = [];
        for (; node; node = node.parentElement) {
          const color = rgba(getComputedStyle(node).backgroundColor);
          if (color[3] > 0) layers.push(color);
          if (color[3] === 1) break;
        }
        let base = [10, 29, 59];
        for (const layer of layers.reverse()) base = over(layer, base);
        return base;
      };
      const ratio = (el: Element) => {
        const bg = bgOf(el);
        const fg = over(rgba(getComputedStyle(el).color), bg);
        const [x, y] = [lum(fg), lum(bg)];
        return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
      };
      const targets = [
        ...document.querySelectorAll(
          ".home-dark a, .home-dark li, .home-dark h3, .home-dark p, .home-dark button span",
        ),
      ].filter(
        (el) =>
          el.textContent?.trim() &&
          !el.closest("[aria-hidden=true]") &&
          !el.closest("[role=img]"),
      );
      return targets
        .map((el) => ({
          text: el.textContent!.trim().slice(0, 30),
          r: ratio(el),
        }))
        .filter((item) => item.r < 4.5);
    });
    expect(ratios).toEqual([]);
  });

  test("the home header stays on one line at 1024px", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await page.goto("/");
    const heights = await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link")
      .evaluateAll((links) =>
        links
          .filter((link) => link.getBoundingClientRect().width > 0)
          .map((link) => link.getBoundingClientRect().height),
      );
    expect(Math.max(...heights)).toBeLessThanOrEqual(48);
  });

  test("the sponsorship disclosure is shown even with reduced motion", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/#video");
    await dismissCookies(page);
    const disclosure = page.getByText("#ad · Sponsored content for OneMiners");
    await expect(disclosure).toBeVisible();
    expect(
      await disclosure.evaluate((node) => {
        let opacity = 1;
        for (let el: Element | null = node; el; el = el.parentElement)
          opacity *= Number(getComputedStyle(el).opacity);
        return opacity;
      }),
    ).toBeGreaterThan(0.9);
  });
});

test("reduced motion hides the demo control that would do nothing", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(
    page.locator("#video").getByRole("button", {
      name: /Pause the demo|Play the full pipeline/,
    }),
  ).toHaveCount(0);
});

test("the calculator announces one short summary, not the whole panel", async ({
  page,
}) => {
  await page.goto("/");
  const calculator = page.locator("#contact");
  await expect(calculator.locator('[aria-live="polite"]')).toHaveCount(1);
  await expect(calculator.locator('[aria-live="polite"]')).toHaveText(
    "YOU PAY NOW: $7,833. WITH TASKWAVEPH: $5,133. YOU COULD SAVE EACH YEAR: $32,400.",
  );
});

test("section waves move and can be paused", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await dismissCookies(page);
  const wave = page.locator("#top .home-wave").last();
  const position = () =>
    wave.evaluate((node) => new DOMMatrix(getComputedStyle(node).transform).e);
  const start = await position();
  await expect.poll(position).not.toBe(start);
  await page.getByRole("button", { name: "Pause moving waves" }).click();
  const play = page.getByRole("button", { name: "Play moving waves" });
  await expect(play).toBeVisible();
  const states = await page
    .locator(".home-wave")
    .evaluateAll((nodes) =>
      nodes.map((node) => getComputedStyle(node).animationPlayState),
    );
  expect(states.length).toBeGreaterThanOrEqual(27);
  expect(new Set(states)).toEqual(new Set(["paused"]));
  const paused = await position();
  await page.waitForTimeout(500);
  expect(await position()).toBe(paused);
  await play.click();
  await expect.poll(position).not.toBe(paused);
});

test("reduced motion keeps the waves still and hides their control", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#top .home-wave").last()).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(page.getByRole("button", { name: /moving waves/ })).toHaveCount(
    0,
  );
});

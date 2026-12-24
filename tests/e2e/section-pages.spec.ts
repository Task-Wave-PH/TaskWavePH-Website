import { test, expect } from "@playwright/test";

const navigation = [
  ["AI Services", "/areas-of-work"],
  ["WaveOffice", "/waveoffice"],
  ["AI Video", "/ai-video"],
  ["Wavemakers", "/wavemakers"],
  ["How It Works", "/how-it-works"],
  ["Careers", "/careers"],
  ["About", "/about"],
] as const;

for (const width of [1024, 1440]) {
  test(`every header link opens its own page at ${width}px`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width, height: 900 });
    for (const start of ["/", "/careers"]) {
      await page.goto(`${start}?source=nav-test`);
      const nav = page.getByRole("navigation", { name: "Main navigation" });
      for (const [label, path] of navigation) {
        const link = nav.getByRole("link", { name: label, exact: true });
        await expect(link).toHaveAttribute("href", `${path}?source=nav-test`);
        // One line per label: the bar must not wrap or crowd out the CTA.
        expect((await link.boundingBox())!.height).toBeLessThan(50);
      }
      const boxes = await nav
        .getByRole("link")
        .evaluateAll((nodes) =>
          nodes
            .map((node) => node.getBoundingClientRect())
            .map(({ left, right }) => ({ left, right })),
        );
      for (const [index, box] of boxes.slice(1).entries())
        expect(box.left).toBeGreaterThan(boxes[index].right);
    }
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    for (const [label, path] of navigation) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path}\\?source=nav-test$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(
        nav.getByRole("link", { name: label, exact: true }),
      ).toHaveAttribute("aria-current", "page");
    }
  });
}

test("the mobile menu lists Home and every page", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(menu.getByRole("link")).toHaveText([
    "Home",
    ...navigation.map(([label]) => label),
    "Work With Us",
  ]);
  await menu.getByRole("link", { name: "AI Video" }).click();
  await expect(page).toHaveURL(/\/ai-video$/);
  await expect(menu).toBeHidden();
});

for (const { path, title, sections } of [
  {
    path: "/waveoffice",
    title: "Walk into our office. Watch the work happen.",
    sections: ["AI agents we built ourselves, with humans in the loop."],
  },
  {
    path: "/ai-video",
    title: "One brief in. Hundreds of ready-to-post videos out.",
    sections: ["The full pipeline, step by step."],
  },
  {
    path: "/wavemakers",
    title: "Meet the AI Wavemakers.",
    sections: [
      "A clear line between what AI does and what you do.",
      "Three steps to your own AI team.",
    ],
  },
]) {
  test(`${path} presents its homepage section as a full page`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`${path}?source=section-test`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    for (const name of sections)
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    const levels = await page
      .locator("main :is(h1,h2,h3,h4)")
      .evaluateAll((nodes) => nodes.map((node) => Number(node.tagName[1])));
    for (const [index, level] of levels.slice(1).entries())
      expect(level - levels[index]).toBeLessThanOrEqual(1);
    await expect(
      page
        .locator("main")
        .getByRole("link", { name: "Discuss Your Business Needs" }),
    ).toHaveAttribute("href", /^\/business-enquiry\?source=section-test/);
  });
}

test("AI video lists all seven steps without playing the demo", async ({
  page,
}) => {
  await page.goto("/ai-video");
  const steps = page.getByRole("region", {
    name: "The full pipeline, step by step.",
  });
  await expect(steps.getByRole("heading", { level: 3 })).toHaveCount(7);
});

test("choosing someone on the office floor opens their details", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/waveoffice");
  await page.getByRole("link", { name: /^Cassy, AI agent/ }).click();
  await expect(
    page.locator("#agent-detail").getByRole("heading", { name: "Cassy" }),
  ).toBeInViewport();
});

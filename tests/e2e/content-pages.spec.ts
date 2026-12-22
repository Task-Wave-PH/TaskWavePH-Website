import { test, expect } from "@playwright/test";

const query =
  "source=cite&campaign=job-fair&utm_source=qr&utm_medium=print&utm_campaign=october";
const routes = ["/areas-of-work", "/how-it-works", "/careers", "/about"];

test("campaign tracking survives multiple page hops and reaches the form", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  // The homepage uses section anchors; landing.spec covers its tracked links.
  await page.goto(`/about?${query}&email=private@example.com`);
  for (const label of ["AI Services", "Careers", "How It Works", "About"]) {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: label, exact: true })
      .click();
    await expect(page).toHaveURL((url) => url.search.slice(1) === query);
  }
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Careers", exact: true })
    .click();
  await page.getByRole("link", { name: "Apply Now" }).first().click();
  await expect(page).toHaveURL(
    new RegExp(`/apply\\?${query.replaceAll("?", "\\?")}$`),
  );
  await expect(page.locator('input[name="source"]')).toHaveValue("cite");
  await expect(page.locator('input[name="campaign"]')).toHaveValue("job-fair");
});

test("mobile menu supports keyboard dismissal, focus restoration, and page navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 850 });
  await page.goto(`/?${query}`);
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Explore TaskWavePH" });
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("link", { name: "Work With Us", exact: true }),
  ).toHaveAttribute("href", `/business-enquiry?${query}`);
  await expect
    .poll(() =>
      dialog.evaluate((node) => node.contains(document.activeElement)),
    )
    .toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await dialog.getByRole("link", { name: "Careers", exact: true }).click();
  await expect(page).toHaveURL(`/careers?${query}`);
  await expect(dialog).toBeHidden();
  await trigger.click();
  await expect(
    dialog.getByRole("link", { name: "Careers", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await expect(
    dialog.getByRole("link", { name: "Apply Now", exact: true }),
  ).toHaveAttribute("href", `/apply?${query}`);
  await dialog.getByRole("button", { name: "Close", exact: true }).click();
  await expect(trigger).toBeFocused();
});

test("dedicated pages have metadata, safe preview messaging, and sitemap entries", async ({
  page,
  request,
}) => {
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `http://localhost:3000${route}`,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      `http://localhost:3000${route}`,
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /.+/,
    );
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute(
      "content",
      /TaskWavePH/,
    );
    if (route === "/careers") {
      await expect(page.getByRole("link", { name: "Apply Now" })).toHaveCount(
        2,
      );
      await expect(
        page.getByText(
          "Applications are opening soon. Preview the form; your information will not be sent or saved.",
        ),
      ).toBeVisible();
    } else {
      await expect(page.getByRole("link", { name: "Apply Now" })).toHaveCount(
        0,
      );
      await expect(
        page.getByRole("link", { name: "Discuss Your Business Needs" }),
      ).toBeVisible();
    }
  }
  await page.goto("/careers");
  await expect(
    page.getByRole("heading", { name: "Open roles", exact: true }),
  ).toBeVisible();
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  for (const route of routes)
    expect(xml).toContain(`http://localhost:3000${route}`);
});

test("service details have working anchors, illustrations, and tracked enquiry links", async ({
  page,
}) => {
  await page.goto(`/areas-of-work?${query}&email=private@example.com`);
  const navigation = page.getByRole("navigation", {
    name: "Jump to a service",
  });
  await expect(navigation.getByRole("link")).toHaveCount(6);
  await navigation
    .getByRole("link", { name: "AI Marketing and Content", exact: true })
    .click();
  await expect(page).toHaveURL(new RegExp("#digital-marketing$"));
  const section = page.locator("#digital-marketing");
  await expect(section).toBeInViewport();
  await expect
    .poll(() =>
      section.evaluate((node) => Math.round(node.getBoundingClientRect().top)),
    )
    .toBe(96);
  await expect(section.getByRole("heading", { level: 2 })).toHaveText(
    "AI Marketing and Content",
  );
  for (const id of [
    "customer-support",
    "digital-marketing",
    "web-development",
    "virtual-assistance",
    "admin-business-support",
    "lead-generation-sales",
  ]) {
    const service = page.locator(`#${id}`);
    await service.scrollIntoViewIfNeeded();
    const illustration = service.locator("img");
    await expect(illustration).toHaveAttribute("alt", "");
    await expect(illustration).toHaveJSProperty("complete", true);
    expect(
      await illustration.evaluate(
        (node) => (node as HTMLImageElement).naturalWidth,
      ),
    ).toBeGreaterThan(0);
    await expect(service.getByRole("link")).toHaveAttribute(
      "href",
      `/business-enquiry?${query}&${new URLSearchParams({
        service: await service.getByRole("heading", { level: 2 }).innerText(),
      })}`,
    );
  }
  await expect(
    page.getByRole("link", {
      name: "Discuss Your Business Needs",
      exact: true,
    }),
  ).toHaveCount(1);
});

test("visible service illustrations recover when native lazy loading stalls", async ({
  page,
}) => {
  await page.addInitScript(() => {
    // Simulate responsive source selection staying stalled even after eager
    // loading is set. Reapplying srcset must recover it without losing sizes.
    const resumed = new WeakSet<HTMLImageElement>();
    const setAttribute = HTMLImageElement.prototype.setAttribute;
    HTMLImageElement.prototype.setAttribute = function (name, value) {
      if (name === "srcset" && this.loading === "eager") resumed.add(this);
      return setAttribute.call(this, name, value);
    };
    const source = Object.getOwnPropertyDescriptor(
      HTMLImageElement.prototype,
      "currentSrc",
    )!;
    Object.defineProperty(HTMLImageElement.prototype, "currentSrc", {
      ...source,
      get() {
        return resumed.has(this) ? source.get!.call(this) : "";
      },
    });
    const descriptor = Object.getOwnPropertyDescriptor(
      HTMLImageElement.prototype,
      "complete",
    )!;
    Object.defineProperty(HTMLImageElement.prototype, "complete", {
      ...descriptor,
      get() {
        return resumed.has(this) && descriptor.get!.call(this);
      },
    });
  });
  await page.goto("/areas-of-work");
  const image = page.locator('img[src*="lead-generation-sales"]');
  await image.evaluate((node) =>
    node.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await expect(image).toHaveAttribute("loading", "eager");
  await expect(image).toHaveJSProperty("complete", true, { timeout: 15000 });
  expect(
    await image.evaluate((node) => (node as HTMLImageElement).naturalWidth),
  ).toBeGreaterThan(0);
});

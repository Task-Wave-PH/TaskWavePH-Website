import { test, expect } from "@playwright/test";

const aiServiceTitles = [
  "AI Customer Support",
  "AI Marketing and Content",
  "AI Web Development",
  "AI Virtual Assistants",
  "AI Admin and Business Support",
  "AI Lead Generation and Sales",
];
const legacyAnchors = [
  "customer-support",
  "digital-marketing",
  "web-development",
  "virtual-assistance",
  "admin-business-support",
  "lead-generation-sales",
];
const oldPositioning =
  /Philippine talent and business support|Philippine outsourcing agency|Filipino talent, communication/;

test.describe("AI-agency positioning beyond the homepage", () => {
  test("services page presents the six AI services on stable anchors", async ({
    page,
  }) => {
    await page.goto("/areas-of-work?source=pages-test");
    await expect(page).toHaveTitle(/AI-Powered Outsourcing Services/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Same services you trust. Now run by AI agents, checked by people.",
    );
    for (const [index, anchor] of legacyAnchors.entries()) {
      await expect(
        page.locator(`#${anchor}`).getByRole("heading", { level: 2 }),
      ).toHaveText(aiServiceTitles[index]);
    }
    await expect(
      page
        .locator("#customer-support")
        .getByText(
          "Agents answer FAQs, sort tickets and pass the tricky ones to your team. Day and night.",
        ),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Discuss AI Customer Support" }),
    ).toHaveAttribute(
      "href",
      "/business-enquiry?source=pages-test&service=AI+Customer+Support",
    );
    await expect(
      page.getByRole("heading", {
        name: "A clear line between what AI does and what you do.",
      }),
    ).toBeVisible();
    await expect(page.locator("main")).not.toContainText(oldPositioning);
  });

  test("how it works follows the owner's three AI-team steps", async ({
    page,
  }) => {
    await page.goto("/how-it-works");
    await expect(page).toHaveTitle(/How Your AI Team Works/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Three steps to your own AI team.",
    );
    const workflow = page.getByRole("list", {
      name: "Business collaboration workflow",
    });
    for (const title of [
      "Show us the busywork",
      "We build your AI team",
      "Agents deliver, you decide",
    ])
      await expect(
        workflow.getByRole("heading", { name: title, exact: true }),
      ).toBeVisible();
    await expect(page.locator("main")).not.toContainText(oldPositioning);
    await expect(page.locator("main")).not.toContainText(
      "Outsource. Optimize. Grow.",
    );
  });

  test("about introduces the AI-powered agency and its Wavemakers", async ({
    page,
  }) => {
    await page.goto("/about");
    await expect(page).toHaveTitle(/About Our AI-Powered Outsourcing Agency/);
    const main = page.locator("main");
    await expect(main).toContainText(
      "An AI-powered outsourcing agency. AI agents do the work, people make the calls.",
    );
    for (const title of ["They build", "They train", "They watch over"])
      await expect(
        main.getByRole("heading", { name: title, exact: true }),
      ).toBeVisible();
    await expect(main).toContainText(
      "I built AI agents for my own team first.",
    );
    await expect(main).toContainText("Rubelyn Aquino, Founder and CEO");
    await expect(main).toContainText("Dagupan City, Pangasinan");
    await expect(main).not.toContainText(oldPositioning);
  });

  test("footer and navigation carry the AI services", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/careers?source=pages-test");
    const footer = page.locator("footer");
    await expect(footer).toContainText(
      "An AI-powered outsourcing agency. AI agents do the work, people make the calls.",
    );
    await expect(footer).not.toContainText(oldPositioning);
    const services = page.getByRole("navigation", {
      name: "Footer services navigation",
    });
    await expect(services.getByRole("link")).toHaveText(aiServiceTitles);
    await expect(
      services.getByRole("link", { name: "AI Web Development" }),
    ).toHaveAttribute(
      "href",
      "/areas-of-work?source=pages-test#web-development",
    );
    await expect(
      page
        .getByRole("navigation", { name: "Main navigation" })
        .getByRole("link", { name: "AI Services", exact: true }),
    ).toHaveAttribute("href", "/areas-of-work?source=pages-test");
    await page.goto("/");
    const ld = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(ld.join("\n")).toContain("AI-powered outsourcing agency");
  });

  test("enquiry page and sitewide default metadata use the AI positioning", async ({
    page,
  }) => {
    await page.goto("/business-enquiry");
    await expect(page).toHaveTitle(/Discuss Your AI Team/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      "Tell us which tasks eat up your week and which TaskWavePH AI services interest you.",
    );
    await page.goto("/this-page-does-not-exist");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      "An AI-powered outsourcing agency. AI agents do the work, people make the calls.",
    );
  });
});

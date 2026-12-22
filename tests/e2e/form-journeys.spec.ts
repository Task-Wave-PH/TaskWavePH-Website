import { test, expect } from "@playwright/test";

test("discussing a service arrives with only that service selected", async ({
  page,
}) => {
  await page.goto("/areas-of-work?source=journey-test");
  await page.getByRole("link", { name: "Discuss AI Web Development" }).click();
  await expect(page).toHaveURL(/\/business-enquiry\?/);
  await expect(
    page.getByRole("checkbox", { name: "AI Web Development" }),
  ).toBeChecked();
  await expect(
    page.locator("form [role=checkbox][aria-checked=true]"),
  ).toHaveCount(1);
});

test("an unknown service in the link selects nothing", async ({ page }) => {
  await page.goto("/business-enquiry?service=Not+a+service");
  await expect(
    page.getByRole("checkbox", { name: "AI Web Development" }),
  ).toBeVisible();
  await expect(
    page.locator("form [role=checkbox][aria-checked=true]"),
  ).toHaveCount(0);
});

for (const [path, field] of [
  ["/business-enquiry", "#company"],
  ["/apply", "#firstName"],
] as const) {
  test(`reading the privacy notice from ${path} keeps typed entries`, async ({
    page,
  }) => {
    await page.goto(path);
    await page.locator(field).fill("Sample entry");
    const opened = page.waitForEvent("popup", { timeout: 5000 });
    await page
      .locator("main form")
      .getByRole("link", { name: /Read the privacy notice/ })
      .click();
    const notice = await opened;
    await expect(notice).toHaveURL(/\/privacy/);
    await expect(page.locator(field)).toHaveValue("Sample entry");
  });
}

test("careers steps do not suggest applications are waiting to open", async ({
  page,
}) => {
  await page.goto("/careers");
  await expect(
    page.getByText(
      "A confirmation appears only after your information is saved.",
    ),
  ).toBeVisible();
  await expect(page.getByText(/when submissions are enabled/)).toHaveCount(0);
});

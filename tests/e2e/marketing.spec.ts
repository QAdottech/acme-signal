import { expect, test } from "@playwright/test";

// The marketing site is public: these tests never sign in.
test("MKT-01: marketing pages are public and navigable in English", async ({ page }) => {
  await page.goto("/public/en");
  await expect(page).toHaveURL(/\/public\/en$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Every relationship");

  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Pricing" }).click();
  await expect(page).toHaveURL(/\/public\/en\/pricing$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Simple pricing");
});

test("MKT-02: the language switcher keeps the page and changes the language", async ({ page }) => {
  await page.goto("/public/en/security");
  await page.getByRole("group").getByText("EN", { exact: true }).click();
  await page.getByRole("link", { name: "Svenska" }).click();
  await expect(page).toHaveURL(/\/public\/sv\/security$/);
  await expect(page.locator("div[lang=sv]")).toBeVisible();
});

test("MKT-03: every page renders in every language", async ({ page }) => {
  for (const locale of ["en", "sv", "pl"]) {
    for (const path of ["", "/features", "/pricing", "/customers", "/security", "/about", "/careers", "/contact"]) {
      const response = await page.goto(`/public/${locale}${path}`);
      expect(response?.status(), `${locale}${path}`).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
  }
});

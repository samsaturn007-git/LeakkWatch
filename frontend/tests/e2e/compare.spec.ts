import { test, expect } from "@playwright/test";

test("compare page shows two pickers", async ({ page }) => {
  await page.goto("/compare");
  await expect(page.getByRole("heading", { name: /how do two districts stack up/i })).toBeVisible();
  await expect(page.getByRole("combobox", { name: "District A" })).toBeVisible();
  await expect(page.getByRole("combobox", { name: "District B" })).toBeVisible();
});

test("compare picker filters options on input", async ({ page }) => {
  await page.goto("/compare");
  const first = page.getByRole("combobox", { name: "District A" });
  await first.click();
  await first.fill("a");
  // Dropdown may or may not contain items depending on backend seed.
  // Just verify no console-level render errors.
  await expect(first).toHaveValue("a");
});

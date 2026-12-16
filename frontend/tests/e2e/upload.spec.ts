import { test, expect } from "@playwright/test";

const SAMPLE_CSV = `district,state,year,scheme,funds_allocated,funds_spent,households_worked
Example,MAHARASHTRA,2023,MGNREGA,1000000,800000,1200
`;

test("upload page shows drop zone and expected columns", async ({ page }) => {
  await page.goto("/upload");
  await expect(page.getByRole("heading", { name: /score your own data|अपना डेटा स्कोर करें/i })).toBeVisible();
  await expect(page.getByText(/drop a csv here/i)).toBeVisible();
  await expect(page.getByText("Expected columns")).toBeVisible();
});

test("CSV preview is rendered after selecting a file", async ({ page }) => {
  await page.goto("/upload");
  await page.setInputFiles('input[type="file"]', { name: "sample.csv", mimeType: "text/csv", buffer: Buffer.from(SAMPLE_CSV) });
  await expect(page.getByRole("columnheader", { name: "district", exact: true })).toBeVisible();
  await expect(page.getByRole("cell", { name: "Example" })).toBeVisible();
});

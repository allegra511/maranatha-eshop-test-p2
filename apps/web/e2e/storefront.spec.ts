
import { test, expect } from "@playwright/test";

test("homepage menampilkan toko Maranatha E-Shop", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Maranatha|E-Shop/i);
  await expect(page.locator("body")).toBeVisible();
});

test("halaman utama menampilkan produk toko", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("Kaos Katun Maranatha")).toBeVisible();
});

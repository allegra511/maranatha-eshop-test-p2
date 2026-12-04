
import { test, expect } from "@playwright/test";

test("pengguna dapat menambahkan produk ke Cart dan membuka Checkout", async ({ page }) => {
  await page.goto("/products/1");
  await page.waitForLoadState("networkidle");

  await expect(
    page.getByRole("heading", { name: "Kaos Katun Maranatha" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Tambah ke Cart" }).click();

  await expect.poll(async () => {
    return page.evaluate(() => localStorage.getItem("cart"));
  }).toBe('{"1":1}');

  await page.goto("/cart");

  await expect(page.getByRole("heading", { name: "Cart" })).toBeVisible();
  await expect(page.getByText("Kaos Katun Maranatha")).toBeVisible();

  await page.getByRole("link", { name: "Lanjut ke Checkout" }).click();

  await expect(page).toHaveURL(/\/checkout/);
  await expect(page.getByRole("heading", { name: "Checkout" })).toBeVisible();
});

test("pengguna dapat membuat pesanan dengan status pending", async ({ page }) => {
  await page.goto("/products/1");
  await page.waitForLoadState("networkidle");

  await page.getByRole("button", { name: "Tambah ke Cart" }).click();

  await expect.poll(async () => {
    return page.evaluate(() => localStorage.getItem("cart"));
  }).toBe('{"1":1}');

  await page.goto("/checkout");
  await page.waitForLoadState("networkidle");

  await page.getByLabel("Nama").fill("Playwright Test");
  await page.getByLabel("Email").fill(`playwright-${Date.now()}@example.com`);
  await page.getByLabel("Telepon").fill("081234567890");
  await page.getByLabel("Alamat Pengiriman").fill("Jl. Contoh No. 123, Bandung");

  await page.getByRole("button", { name: "Buat Pesanan" }).click();

  await expect(page).toHaveURL(/\/order\/[^/]+/, { timeout: 15000 });

  await expect(
    page.getByText("Menunggu Pembayaran")
  ).toBeVisible();

  await expect(
    page.getByRole("heading", { name: "Instruksi Pembayaran" })
  ).toBeVisible();
});

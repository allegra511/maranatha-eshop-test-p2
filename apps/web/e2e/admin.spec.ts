
import { test, expect } from "@playwright/test";

test("admin dapat login dan menyetujui pembayaran pesanan", async ({ page }) => {
  const email = `admin-test-${Date.now()}@example.com`;

  // 1. Buka halaman produk
  await page.goto("/products/1");
  await page.waitForLoadState("networkidle");

  await page.getByRole("button", { name: "Tambah ke Cart" }).click();

  await expect.poll(async () => {
    return page.evaluate(() => localStorage.getItem("cart"));
  }).toBe('{"1":1}');

  // 2. Isi Checkout
  await page.goto("/checkout");
  await page.waitForLoadState("networkidle");

  await page.getByLabel("Nama").fill("Admin Approval Test");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Telepon").fill("081234567890");

  // Alamat minimal 10 karakter
  await page.getByLabel("Alamat Pengiriman").fill(
    "Jl. Contoh No. 123, Bandung"
  );

  await page.getByRole("button", { name: "Buat Pesanan" }).click();

  // 3. Pastikan pesanan berhasil dibuat
  await expect(page).toHaveURL(/\/order\/[^/]+/, {
    timeout: 15000
  });

  const orderCode = page.url().split("/").pop()!;

  console.log("PESANAN BARU:", orderCode);

  await expect(page.getByText("Menunggu Pembayaran")).toBeVisible();

  // 4. Login admin
  await page.goto("/admin");
  await page.waitForLoadState("networkidle");

  await page.getByLabel("Password Admin").fill("admin123");
  await page.getByRole("button", { name: "Masuk" }).click();

  await expect(
    page.getByRole("button", { name: "Logout admin" })
  ).toBeVisible();

  // 5. Temukan pesanan yang baru dibuat
  const orderCard = page.getByText(orderCode).locator("xpath=../../..");

  await expect(orderCard).toBeVisible();

  const approveButton = orderCard.getByRole("button", {
    name: "Approve"
  });

  await expect(approveButton).toBeVisible();

  // 6. Approve pembayaran
  console.log("Menyetujui pesanan:", orderCode);

  await approveButton.click();

  await expect(orderCard).toBeHidden();

  // 7. Verifikasi status pembayaran
  await page.goto(`/order/${orderCode}`);

  await expect(page.getByText("Sudah Dibayar")).toBeVisible();

  console.log("STATUS AKHIR: paid");
});

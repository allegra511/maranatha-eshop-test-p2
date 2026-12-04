
import { test, expect } from "@playwright/test";

test("member dapat register, login, dan logout", async ({ page }) => {
  const email = `playwright-${Date.now()}@example.com`;
  const password = "password123";

  // 1. Registrasi member
  await page.goto("/register");
  await page.waitForLoadState("networkidle");

  await expect(
    page.getByRole("heading", { name: "Daftar" })
  ).toBeVisible();

  await page.getByLabel("Nama").fill("Playwright Member");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password (min. 6 karakter)").fill(password);

  await page.getByRole("button", { name: "Daftar" }).click();

  // Setelah registrasi berhasil, pengguna diarahkan ke homepage
  await expect(page).toHaveURL("/", { timeout: 15000 });

  // 2. Logout terlebih dahulu untuk menguji login secara terpisah
  // Logout dilakukan melalui API karena tombol logout member
  // berada pada komponen navigasi.
  await page.request.post("/api/auth/logout");

  // 3. Login member
  await page.goto("/login");
  await page.waitForLoadState("networkidle");

  await expect(
    page.getByRole("heading", { name: "Login" })
  ).toBeVisible();

  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);

  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("/", { timeout: 15000 });

  // Pastikan sesi login tersedia
  const meResponse = await page.request.get("/api/auth/me");
  expect(meResponse.status()).toBe(200);

  // 4. Logout member
  await page.request.post("/api/auth/logout");

  // Pastikan sesi sudah berakhir
  const logoutResponse = await page.request.get("/api/auth/me");
  expect(logoutResponse.status()).toBe(401);
});

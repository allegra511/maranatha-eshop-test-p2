# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.spec.ts >> member dapat register, login, dan logout
- Location: e2e/auth.spec.ts:4:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Login' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Login' }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Login' })

```

```yaml
- banner:
  - link "Maranatha":
    - /url: /
  - navigation:
    - link "Home":
      - /url: /
    - link "Produk":
      - /url: /products
    - link "Cart":
      - /url: /cart
    - link "Login":
      - /url: /login
- main:
  - heading "500" [level=1]
  - paragraph: Internal Error
  - link "Kembali ke Home":
    - /url: /
- contentinfo: © Maranatha — demo toko online
```

# Test source

```ts
  1  | 
  2  | import { test, expect } from "@playwright/test";
  3  | 
  4  | test("member dapat register, login, dan logout", async ({ page }) => {
  5  |   const email = `playwright-${Date.now()}@example.com`;
  6  |   const password = "password123";
  7  | 
  8  |   // 1. Registrasi member
  9  |   await page.goto("/register");
  10 |   await page.waitForLoadState("networkidle");
  11 | 
  12 |   await expect(
  13 |     page.getByRole("heading", { name: "Daftar" })
  14 |   ).toBeVisible();
  15 | 
  16 |   await page.getByLabel("Nama").fill("Playwright Member");
  17 |   await page.getByLabel("Email").fill(email);
  18 |   await page.getByLabel("Password (min. 6 karakter)").fill(password);
  19 | 
  20 |   await page.getByRole("button", { name: "Daftar" }).click();
  21 | 
  22 |   // Setelah registrasi berhasil, pengguna diarahkan ke homepage
  23 |   await expect(page).toHaveURL("/", { timeout: 15000 });
  24 | 
  25 |   // 2. Logout terlebih dahulu untuk menguji login secara terpisah
  26 |   // Logout dilakukan melalui API karena tombol logout member
  27 |   // berada pada komponen navigasi.
  28 |   await page.request.post("/api/auth/logout");
  29 | 
  30 |   // 3. Login member
  31 |   await page.goto("/login");
  32 |   await page.waitForLoadState("networkidle");
  33 | 
  34 |   await expect(
  35 |     page.getByRole("heading", { name: "Login" })
> 36 |   ).toBeVisible();
     |     ^ Error: expect(locator).toBeVisible() failed
  37 | 
  38 |   await page.getByLabel("Email").fill(email);
  39 |   await page.getByLabel("Password").fill(password);
  40 | 
  41 |   await page.getByRole("button", { name: "Login" }).click();
  42 | 
  43 |   await expect(page).toHaveURL("/", { timeout: 15000 });
  44 | 
  45 |   // Pastikan sesi login tersedia
  46 |   const meResponse = await page.request.get("/api/auth/me");
  47 |   expect(meResponse.status()).toBe(200);
  48 | 
  49 |   // 4. Logout member
  50 |   await page.request.post("/api/auth/logout");
  51 | 
  52 |   // Pastikan sesi sudah berakhir
  53 |   const logoutResponse = await page.request.get("/api/auth/me");
  54 |   expect(logoutResponse.status()).toBe(401);
  55 | });
  56 | 
```
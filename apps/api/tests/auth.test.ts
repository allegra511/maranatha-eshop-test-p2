
import { describe, expect, test } from "bun:test";
import { Hono } from "hono";
import {
  ADMIN_COOKIE,
  adminToken,
  adminPasswordMatches,
  adminCookieOptions,
  requireAdmin,
  setAdminCookie,
  clearAdminCookie,
} from "../src/lib/auth";
import type { Env } from "../src/env";

const env = {
  adminPassword: "admin123",
  adminSessionSecret: "test-secret-key",
  shippingFlatFee: 15000,
  bankName: "BCA",
  bankAccountNumber: "1234567890",
  bankAccountHolder: "PT Maranatha",
  s3Bucket: "maranatha",
  s3Region: "us-east-1",
  s3PublicBaseUrl: "http://localhost:9000/maranatha",
  awsAccessKeyId: "minioadmin",
  awsSecretAccessKey: "minioadmin",
} satisfies Env;

describe("adminToken", () => {
  test("menghasilkan token yang konsisten untuk secret yang sama", () => {
    expect(adminToken("secret")).toBe(adminToken("secret"));
  });

  test("menghasilkan token berbeda untuk secret berbeda", () => {
    expect(adminToken("secret-a")).not.toBe(adminToken("secret-b"));
  });
});

describe("adminPasswordMatches", () => {
  test("mengembalikan true jika password cocok", () => {
    expect(adminPasswordMatches("admin123", "admin123")).toBe(true);
  });

  test("mengembalikan false jika password berbeda", () => {
    expect(adminPasswordMatches("admin123", "wrong")).toBe(false);
  });

  test("mengembalikan false jika panjang password berbeda", () => {
    expect(adminPasswordMatches("admin", "admin123")).toBe(false);
  });
});

describe("adminCookieOptions", () => {
  test("menghasilkan konfigurasi cookie yang aman", () => {
    const options = adminCookieOptions(env);

    expect(options.path).toBe("/");
    expect(options.httpOnly).toBe(true);
    expect(options.sameSite).toBe("Lax");
    expect(options.maxAge).toBe(28800);
  });
});

describe("requireAdmin", () => {
  test("menolak akses tanpa cookie admin", async () => {
    const app = new Hono();

    app.use("*", requireAdmin(env));
    app.get("/admin", (c) => c.json({ success: true }));

    const response = await app.request("/admin");

    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({
      error: "UNAUTHORIZED",
    });
  });

  test("mengizinkan akses dengan token admin yang valid", async () => {
    const app = new Hono();

    app.use("*", requireAdmin(env));
    app.get("/admin", (c) => c.json({ success: true }));

    const response = await app.request("/admin", {
      headers: {
        Cookie: `${ADMIN_COOKIE}=${adminToken(env.adminSessionSecret)}`,
      },
    });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
  });

  test("menolak token admin yang tidak valid", async () => {
    const app = new Hono();

    app.use("*", requireAdmin(env));
    app.get("/admin", (c) => c.json({ success: true }));

    const response = await app.request("/admin", {
      headers: {
        Cookie: `${ADMIN_COOKIE}=invalid-token`,
      },
    });

    expect(response.status).toBe(401);
  });
});

describe("setAdminCookie dan clearAdminCookie", () => {
  test("setAdminCookie mengirim cookie admin", async () => {
    const app = new Hono();

    app.get("/login", (c) => {
      setAdminCookie(c, env);
      return c.json({ success: true });
    });

    const response = await app.request("/login");
    const cookie = response.headers.get("Set-Cookie");

    expect(cookie).toContain(ADMIN_COOKIE);
    expect(cookie).toContain(adminToken(env.adminSessionSecret));
    expect(cookie).toContain("HttpOnly");
  });

  test("clearAdminCookie menghapus cookie admin", async () => {
    const app = new Hono();

    app.get("/logout", (c) => {
      clearAdminCookie(c);
      return c.json({ success: true });
    });

    const response = await app.request("/logout");
    const cookie = response.headers.get("Set-Cookie");

    expect(cookie).toContain(ADMIN_COOKIE);
    expect(cookie).toContain("Max-Age=0");
  });
});

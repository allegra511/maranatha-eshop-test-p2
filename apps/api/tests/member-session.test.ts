
import { describe, expect, test } from "bun:test";
import { Hono } from "hono";
import {
  MEMBER_COOKIE,
  memberToken,
  memberIdFromCookie,
  setMemberCookie,
  clearMemberCookie,
} from "../src/lib/member-session";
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

describe("memberToken", () => {
  test("menghasilkan token yang konsisten", () => {
    expect(memberToken("secret", 10)).toBe(memberToken("secret", 10));
  });

  test("menghasilkan token berbeda untuk ID member berbeda", () => {
    expect(memberToken("secret", 10)).not.toBe(memberToken("secret", 20));
  });

  test("menghasilkan token berbeda untuk secret berbeda", () => {
    expect(memberToken("secret-a", 10)).not.toBe(memberToken("secret-b", 10));
  });
});

describe("memberIdFromCookie", () => {
  test("mengembalikan null jika cookie tidak tersedia", async () => {
    const app = new Hono();

    app.get("/", (c) => {
      return c.json({ memberId: memberIdFromCookie(c, env) });
    });

    const response = await app.request("/");
    expect(await response.json()).toEqual({ memberId: null });
  });

  test("mengembalikan ID member jika token valid", async () => {
    const memberId = 42;
    const token = memberToken(env.adminSessionSecret, memberId);
    const app = new Hono();

    app.get("/", (c) => {
      return c.json({ memberId: memberIdFromCookie(c, env) });
    });

    const response = await app.request("/", {
      headers: {
        Cookie: `${MEMBER_COOKIE}=${token}`,
      },
    });

    expect(await response.json()).toEqual({ memberId });
  });

  test("mengembalikan null jika token tidak valid", async () => {
    const app = new Hono();

    app.get("/", (c) => {
      return c.json({ memberId: memberIdFromCookie(c, env) });
    });

    const response = await app.request("/", {
      headers: {
        Cookie: `${MEMBER_COOKIE}=invalid-token`,
      },
    });

    expect(await response.json()).toEqual({ memberId: null });
  });

  test("mengembalikan null jika ID member di luar rentang pencarian", async () => {
    const token = memberToken(env.adminSessionSecret, 10001);
    const app = new Hono();

    app.get("/", (c) => {
      return c.json({ memberId: memberIdFromCookie(c, env) });
    });

    const response = await app.request("/", {
      headers: {
        Cookie: `${MEMBER_COOKIE}=${token}`,
      },
    });

    expect(await response.json()).toEqual({ memberId: null });
  });
});

describe("setMemberCookie", () => {
  test("membuat cookie member dengan konfigurasi yang benar", async () => {
    const app = new Hono();

    app.get("/", (c) => {
      setMemberCookie(c, env, 42);
      return c.json({ success: true });
    });

    const response = await app.request("/");
    const cookie = response.headers.get("Set-Cookie");

    expect(cookie).toContain(MEMBER_COOKIE);
    expect(cookie).toContain(memberToken(env.adminSessionSecret, 42));
    expect(cookie).toContain("HttpOnly");
    expect(cookie).toContain("Max-Age=2592000");
  });
});

describe("clearMemberCookie", () => {
  test("menghapus cookie member", async () => {
    const app = new Hono();

    app.get("/", (c) => {
      clearMemberCookie(c);
      return c.json({ success: true });
    });

    const response = await app.request("/");
    const cookie = response.headers.get("Set-Cookie");

    expect(cookie).toContain(MEMBER_COOKIE);
    expect(cookie).toContain("Max-Age=0");
  });
});
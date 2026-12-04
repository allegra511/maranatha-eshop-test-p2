
import { describe, expect, test, beforeEach, afterEach } from "bun:test";
import { envFromProcess } from "../src/env";

const originalEnv = { ...process.env };

const validEnv = {
  ADMIN_PASSWORD: "admin123",
  ADMIN_SESSION_SECRET: "test-secret",
  SHIPPING_FLAT_FEE: "15000",
  BANK_NAME: "BCA",
  BANK_ACCOUNT_NUMBER: "1234567890",
  BANK_ACCOUNT_HOLDER: "PT Maranatha",
  S3_BUCKET: "maranatha",
  S3_REGION: "ap-southeast-1",
  S3_PUBLIC_BASE_URL: "http://localhost:9000/maranatha",
  S3_ACCESS_KEY_ID: "minioadmin",
  S3_SECRET_ACCESS_KEY: "minioadmin",
};

describe("envFromProcess", () => {
  beforeEach(() => {
    process.env = { ...validEnv };
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  test("membaca seluruh environment variable dengan benar", () => {
    const env = envFromProcess();

    expect(env.adminPassword).toBe("admin123");
    expect(env.adminSessionSecret).toBe("test-secret");
    expect(env.shippingFlatFee).toBe(15000);
    expect(env.bankName).toBe("BCA");
    expect(env.bankAccountNumber).toBe("1234567890");
    expect(env.bankAccountHolder).toBe("PT Maranatha");
    expect(env.s3Bucket).toBe("maranatha");
    expect(env.s3Region).toBe("ap-southeast-1");
  });

  test("menggunakan nilai default shipping flat fee jika tidak tersedia", () => {
    delete process.env.SHIPPING_FLAT_FEE;

    const env = envFromProcess();

    expect(env.shippingFlatFee).toBe(0);
  });

  test("menggunakan region default jika S3_REGION tidak tersedia", () => {
    delete process.env.S3_REGION;

    const env = envFromProcess();

    expect(env.s3Region).toBe("us-east-1");
  });

  test("membaca S3_ENDPOINT jika tersedia", () => {
    process.env.S3_ENDPOINT = "http://localhost:9000";

    const env = envFromProcess();

    expect(env.s3Endpoint).toBe("http://localhost:9000");
  });

  test("menghasilkan undefined jika S3_ENDPOINT tidak tersedia", () => {
    delete process.env.S3_ENDPOINT;

    const env = envFromProcess();

    expect(env.s3Endpoint).toBeUndefined();
  });

  test("mengubah SHIPPING_FLAT_FEE menjadi angka", () => {
    process.env.SHIPPING_FLAT_FEE = "25000";

    const env = envFromProcess();

    expect(env.shippingFlatFee).toBe(25000);
    expect(typeof env.shippingFlatFee).toBe("number");
  });

  test("menghasilkan error jika environment wajib tidak tersedia", () => {
    delete process.env.ADMIN_PASSWORD;

    expect(() => envFromProcess()).toThrow(
      "env ADMIN_PASSWORD is required"
    );
  });
});


import { describe, expect, test } from "bun:test";
import { createOrderSchema } from "./index";

const validOrder = {
  customerName: "Allegra",
  customerEmail: "allegra@example.com",
  customerPhone: "081234567890",
  shippingAddress: "Jalan Surya Sumantri No. 65, Bandung",
  items: [{ productId: 1, qty: 2 }],
};

describe("createOrderSchema", () => {
  test("menerima data pesanan valid", () => {
    expect(createOrderSchema.safeParse(validOrder).success).toBe(true);
  });

  test("menolak nama kosong", () => {
    expect(createOrderSchema.safeParse({
      ...validOrder,
      customerName: "",
    }).success).toBe(false);
  });

  test("menolak nama lebih dari 120 karakter", () => {
    expect(createOrderSchema.safeParse({
      ...validOrder,
      customerName: "A".repeat(121),
    }).success).toBe(false);
  });

  test("menolak email tidak valid", () => {
    expect(createOrderSchema.safeParse({
      ...validOrder,
      customerEmail: "email-salah",
    }).success).toBe(false);
  });

  test("menolak email lebih dari 160 karakter", () => {
    expect(createOrderSchema.safeParse({
      ...validOrder,
      customerEmail: `${"a".repeat(150)}@example.com`,
    }).success).toBe(false);
  });

  test("menolak nomor telepon kurang dari 6 karakter", () => {
    expect(createOrderSchema.safeParse({
      ...validOrder,
      customerPhone: "12345",
    }).success).toBe(false);
  });

  test("menolak alamat kurang dari 10 karakter", () => {
    expect(createOrderSchema.safeParse({
      ...validOrder,
      shippingAddress: "Bandung",
    }).success).toBe(false);
  });

  test("menolak items kosong", () => {
    expect(createOrderSchema.safeParse({
      ...validOrder,
      items: [],
    }).success).toBe(false);
  });

  test("menolak productId bukan integer positif", () => {
    expect(createOrderSchema.safeParse({
      ...validOrder,
      items: [{ productId: 0, qty: 1 }],
    }).success).toBe(false);
  });

  test("menolak qty kurang dari 1", () => {
    expect(createOrderSchema.safeParse({
      ...validOrder,
      items: [{ productId: 1, qty: 0 }],
    }).success).toBe(false);
  });

  test("menolak qty lebih dari 99", () => {
    expect(createOrderSchema.safeParse({
      ...validOrder,
      items: [{ productId: 1, qty: 100 }],
    }).success).toBe(false);
  });

  test("menerima qty maksimal 99", () => {
    expect(createOrderSchema.safeParse({
      ...validOrder,
      items: [{ productId: 1, qty: 99 }],
    }).success).toBe(true);
  });
});

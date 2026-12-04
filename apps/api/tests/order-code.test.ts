
import { describe, expect, test } from "bun:test";
import { generateOrderCode } from "../src/lib/order-code";

describe("generateOrderCode", () => {
    test("menghasilkan kode dengan prefix ORD-", () => {
        const code = generateOrderCode();

        expect(code.startsWith("ORD-")).toBe(true);
    });

    test("menghasilkan 8 karakter setelah prefix", () => {
        const code = generateOrderCode();

        expect(code).toMatch(/^ORD-[A-Z2-9]{8}$/);
    });

    test("tidak menggunakan karakter I, O, 0, dan 1 pada kode acak", () => {
        const randomPart = generateOrderCode().slice(4);

        expect(randomPart).not.toMatch(/[IO01]/);
    });

    test("menghasilkan kode yang berbeda pada beberapa pemanggilan", () => {
        const codes = new Set(
            Array.from({ length: 100 }, () => generateOrderCode())
        );

        expect(codes.size).toBeGreaterThan(1);
    });
});


import { describe, expect, test, mock, beforeEach } from "bun:test";
import { createS3Presigner } from "../src/lib/s3";
import type { Env } from "../src/env";

interface PresignedPostOptions {
  Bucket: string;
  Key: string;
  Conditions: unknown[];
  Fields: Record<string, string>;
  Expires: number;
}

const mockCreatePresignedPost = mock(
  async (_client: unknown, _options: PresignedPostOptions) => ({
    url: "https://example.com/upload",
    fields: {
      key: "products/test-image.png",
      "Content-Type": "image/png",
    },
  })
);

mock.module("@aws-sdk/s3-presigned-post", () => ({
  createPresignedPost: mockCreatePresignedPost,
}));

const env = {
  adminPassword: "admin123",
  adminSessionSecret: "test-secret",
  shippingFlatFee: 15000,
  bankName: "BCA",
  bankAccountNumber: "1234567890",
  bankAccountHolder: "PT Maranatha",
  s3Bucket: "maranatha",
  s3Region: "us-east-1",
  s3Endpoint: "http://localhost:9000",
  s3PublicBaseUrl: "http://localhost:9000/maranatha",
  awsAccessKeyId: "minioadmin",
  awsSecretAccessKey: "minioadmin",
} satisfies Env;

describe("createS3Presigner", () => {
  beforeEach(() => {
    mockCreatePresignedPost.mockClear();
  });

  test("menerima format gambar JPEG", async () => {
    const presigner = createS3Presigner(env);

    const result = await presigner.createPresignedUpload({
      filename: "photo.jpg",
      contentType: "image/jpeg",
    });

    expect(result.uploadUrl).toBe("https://example.com/upload");
    expect(result.publicUrl).toContain("products/");
  });

  test("menerima format gambar PNG", async () => {
    const presigner = createS3Presigner(env);

    const result = await presigner.createPresignedUpload({
      filename: "photo.png",
      contentType: "image/png",
    });

    expect(result.uploadUrl).toBe("https://example.com/upload");
    expect(result.fields["Content-Type"]).toBe("image/png");
  });

  test("menerima format gambar WebP", async () => {
    const presigner = createS3Presigner(env);

    const result = await presigner.createPresignedUpload({
      filename: "photo.webp",
      contentType: "image/webp",
    });

    expect(result.uploadUrl).toBe("https://example.com/upload");
  });

  test("menolak format file yang tidak didukung", async () => {
    const presigner = createS3Presigner(env);

    await expect(
      presigner.createPresignedUpload({
        filename: "document.pdf",
        contentType: "application/pdf",
      })
    ).rejects.toThrow("INVALID_CONTENT_TYPE");
  });

  test("tidak memanggil presigned post jika format tidak valid", async () => {
    const presigner = createS3Presigner(env);

    await expect(
      presigner.createPresignedUpload({
        filename: "document.pdf",
        contentType: "application/pdf",
      })
    ).rejects.toThrow("INVALID_CONTENT_TYPE");

    expect(mockCreatePresignedPost).not.toHaveBeenCalled();
  });

  test("menghasilkan URL publik dengan nama file", async () => {
    const presigner = createS3Presigner(env);

    const result = await presigner.createPresignedUpload({
      filename: "product.png",
      contentType: "image/png",
    });

    expect(result.publicUrl).toStartWith(
      "http://localhost:9000/maranatha/products/"
    );

    expect(result.publicUrl).toEndWith("-product.png");
  });

  test("mengatur batas ukuran upload maksimal 5 MB", async () => {
    const presigner = createS3Presigner(env);

    await presigner.createPresignedUpload({
      filename: "product.png",
      contentType: "image/png",
    });

    const options = mockCreatePresignedPost.mock.calls[0]![1];

    expect(options.Conditions).toContainEqual([
      "content-length-range",
      1,
      5 * 1024 * 1024,
    ]);
  });

  test("mengatur masa berlaku URL selama 600 detik", async () => {
    const presigner = createS3Presigner(env);

    await presigner.createPresignedUpload({
      filename: "product.png",
      contentType: "image/png",
    });

    const options = mockCreatePresignedPost.mock.calls[0]![1];

    expect(options.Expires).toBe(600);
  });
});

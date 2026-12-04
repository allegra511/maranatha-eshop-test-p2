# Dokumentasi Testing — Maranatha E-Shop

Dokumen ini menjelaskan jenis pengujian, cara menjalankan test,
cara menambahkan test baru, dan cara mengatasi masalah umum.

## 1. Peta Testing

Proyek menggunakan Bun Test untuk API dan Playwright untuk E2E web.

| File | Fokus pengujian | Jenis | Database |
|---|---|---|---|
| order-code.test.ts | Format dan generator kode order | Unit | Tidak |
| env.test.ts | Validasi environment | Unit | Tidak |
| member-session.test.ts | Token dan session member | Unit | Tidak |
| s3.test.ts | Presigned upload dan validasi gambar | Unit | Tidak |
| auth.test.ts | Fungsi autentikasi | Unit | Tidak |
| db.test.ts | Koneksi dan operasi database | Integration | Ya |
| admin-auth.test.ts | Login dan autentikasi admin | Integration | Ya |
| member-auth.test.ts | Registrasi dan login member | Integration | Ya |
| orders.test.ts | Pembuatan dan pengelolaan order | Integration | Ya |
| admin-orders.test.ts | Pengelolaan order oleh admin | Integration | Ya |
| admin-products.test.ts | Pengelolaan produk admin | Integration | Ya |
| products.test.ts | API produk | Integration | Ya |

Test API berada di `apps/api/tests/`.

Test browser berada di `apps/web/e2e/`:

| File | Fokus pengujian | Jenis |
|---|---|---|
| storefront.spec.ts | Halaman utama dan produk | E2E |
| auth.spec.ts | Register, login, dan logout | E2E |
| checkout.spec.ts | Keranjang dan checkout | E2E |
| admin.spec.ts | Admin menyetujui pesanan | E2E |

## 2. Persiapan

Pastikan Bun dan Docker sudah terpasang.

Install dependency dari root proyek:

```bash
bun install
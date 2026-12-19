# SiPustaka REST API (Laravel 13 + Sanctum)

## Isi paket
- `overlay/` : seluruh kode (model, migration, Form Request, controller, routes/api.php, seeder)
- `setup.bat` / `setup.sh` : instalasi otomatis
- `patch_env.php` : mengatur .env ke MySQL db_sipustaka
- `SiPustaka_API.postman_collection.json` : koleksi Postman siap import (semua pengujian)

## Cara pakai
1. Nyalakan MySQL, buat database `db_sipustaka`.
2. Jalankan `setup.bat 2310123` (ganti dengan NIM-mu) atau `bash setup.sh 2310123`
   -> membuat project `sipustaka_api_2310123`.
3. `cd sipustaka_api_2310123` lalu `php artisan serve`
4. Postman: Import koleksi, base URL sudah `http://127.0.0.1:8000/api`.

Akun seeder: user1@sipustaka.test dan user2@sipustaka.test, password `password123`.
Butuh PHP 8.3+ dan Composer.

## Endpoint
| Method | URL | Login | Keterangan |
|---|---|---|---|
| POST | /api/register | - | daftar, dapat token |
| POST | /api/login | - | login, dapat token |
| POST | /api/logout | ya | hapus token aktif |
| GET | /api/user | ya | cek pengguna dari token |
| GET | /api/books | - | daftar buku (`?q=` cari) |
| GET | /api/books/{id} | - | detail buku |
| GET | /api/books/{id}/cover | - | buka file sampul (404 jika tidak ada) |
| POST | /api/books | ya | tambah buku (form-data, cover opsional) |
| POST | /api/books/{id} + `_method=PUT` | ya | ubah buku (form-data) |
| DELETE | /api/books/{id} | ya | hapus buku + sampulnya |
| GET/POST | /api/loans | ya | daftar / catat peminjaman |
| GET | /api/loans/{id} | ya | detail |
| PUT | /api/loans/{id} | ya | ubah (hanya pemilik, selain itu 403) |
| DELETE | /api/loans/{id} | ya | hapus (hanya pemilik, selain itu 403) |

Header yang dipakai Postman: `Accept: application/json` dan (untuk endpoint yang wajib login) `Authorization: Bearer <token>`
(koleksi sudah mengaturnya; token tersimpan otomatis setelah Login/Register).

## Catatan penting
- **Ubah buku dengan file**: PHP tidak membaca form-data pada metode PUT. Kirim **POST** ke `/api/books/{id}`
  dengan field form-data `_method` = `PUT`. Tanpa file (JSON) boleh memakai PUT biasa.
- Sampul disimpan di `storage/app/private/covers` (folder private, tidak bisa dibuka lewat URL langsung);
  satu-satunya jalan membukanya adalah `GET /api/books/{id}/cover`.
- Uji "file terlalu besar": gunakan gambar ~3 MB. Jika `upload_max_filesize` PHP-mu lebih kecil dari
  ukuran file, hasilnya tetap 422 (pesan "gagal diunggah").

## Daftar tangkapan layar yang perlu diambil di Postman
1. Register (201) dan Login (token muncul)
2. GET /api/books tanpa login (200)
3. POST /api/books tanpa login (401)
4. POST /api/books berhasil, stok huruf (422), data kosong (422)
5. Upload cover: berhasil (201, cover_url terisi), terlalu besar (422), format salah (422)
6. GET /api/books/{id}/cover (tab Preview menampilkan gambar)
7. Ubah buku + ganti cover, lalu bukti file lama hilang di storage/app/private/covers
8. Hapus buku (file cover ikut hilang)
9. Loans: catat (201), ubah milik sendiri (200), ubah/hapus milik orang lain (403), hapus milik sendiri (200)
10. Logout, lalu GET /api/user -> 401

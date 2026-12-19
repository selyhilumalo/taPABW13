# SiPustaka Web

Frontend ReactJS + Vite untuk REST API SiPustaka.

## Menjalankan Backend

```bash
cd C:\laragon\www\ta11_PABW\sipustaka_api_package\sipustaka_api_707012500082
php artisan serve --host=127.0.0.1 --port=8000
```

Pastikan MySQL aktif dan database `db_sipustaka` tersedia. Jangan menjalankan `migrate:fresh` karena akan menghapus data.

Untuk menerapkan migrasi yang belum dijalankan:

```bash
php artisan migrate
```

## Menjalankan Frontend

```bash
cd C:\laragon\www\ta11_PABW\sipustaka_web_NIM
npm install
npm run dev
```

Aplikasi frontend tersedia di `http://localhost:5173`.

## Konfigurasi Environment

File `.env` frontend:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Backend menggunakan MySQL pada `127.0.0.1:3306`, database `db_sipustaka`.

## Akun Pengujian

Seeder menyediakan:

- `user1@sipustaka.test` / `password123`
- `user2@sipustaka.test` / `password123`

## Endpoint Frontend

| Fungsi | Endpoint |
|---|---|
| Register | `POST /api/register` |
| Login | `POST /api/login` |
| Pengguna aktif | `GET /api/user` dan `GET /api/auth/me` |
| Logout | `POST /api/logout` |
| Daftar/detail buku | `GET /api/books`, `GET /api/books/{id}` |
| Tambah buku | `POST /api/books` |
| Ubah buku | `POST /api/books/{id}` dengan `_method=PATCH` |
| Hapus buku | `DELETE /api/books/{id}` |
| Sampul buku | `GET /api/books/{id}/cover` |
| Peminjaman | `GET|POST /api/loans` |
| Detail/ubah/hapus peminjaman | `GET|PATCH|DELETE /api/loans/{id}` |

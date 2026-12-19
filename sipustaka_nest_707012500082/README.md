# SiPustaka NestJS

REST API NestJS pengganti Laravel untuk SiPustaka, menggunakan database MySQL terpisah `sipustaka_nest`.

## Prasyarat

- Node.js
- npm
- Laragon/MySQL
- Postman/Newman for collection testing

## Instalasi

```powershell
cd C:\laragon\www\ta11_12_13_PABW\sipustaka_nest_707012500082
npm install
Copy-Item .env.example .env
```

Konfigurasi `.env`:

```text
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_DATABASE=sipustaka_nest
JWT_SECRET=generate-a-long-random-secret
JWT_EXPIRES_IN=1d
PORT=8000
```

## Database

Database baru harus dibuat tanpa mengubah database Laravel:

```sql
CREATE DATABASE sipustaka_nest CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Jalankan migration dan seeder:

```powershell
npm run migration:run
npm run seed
npm run start
```

Backend tersedia di `http://127.0.0.1:8000/api`.

## Frontend React

The existing React client only needs this value in `sipustaka_web_707012500082/.env`:

```text
VITE_API_URL=http://127.0.0.1:8000/api
```

Run it in another terminal:

```powershell
cd C:\laragon\www\ta11_12_13_PABW\sipustaka_web_707012500082
npm install
npm run dev
```

## API tests (Postman collection / Newman)

The collection targets `http://127.0.0.1:8000/api`, tests the full auth/books/loans flows and uses local upload fixtures. From this project directory:

```powershell
npm run postman:generate
npm run postman:test
```

`postman:test` runs the Postman v2.1 collection with Newman (Postman's official command-line collection runner). The JSON report is written to `dokumentasi/pengujian_postman/newman-results.json`. Upload fixtures live in `test/fixtures/`.

The suite creates its own unique registration and temporary book/loan records. The seeded accounts and sample catalog remain in place.

## Akun pengujian

- `user1@sipustaka.test` / `password123`
- `user2@sipustaka.test` / `password123`

## Endpoint utama

- `POST /api/register`
- `POST /api/login`
- `GET /api/user`
- `GET /api/auth/me`
- `POST /api/logout`
- `GET /api/books?q=`
- `GET /api/books/:id`
- `GET /api/books/:id/cover`
- `POST /api/books`
- `PUT|PATCH|POST /api/books/:id`
- `DELETE /api/books/:id`
- `GET|POST /api/loans`
- `GET|PUT|PATCH|DELETE /api/loans/:id`

## Dokumentasi pengujian

- Postman/Newman output and screenshots: `dokumentasi/pengujian_postman/`
- React/browser screenshots: `dokumentasi/pengujian_react/`

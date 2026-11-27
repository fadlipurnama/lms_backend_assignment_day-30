# LMS Backend API

Express + Better Auth + Neon PostgreSQL. Deploy-ready ke Vercel.

## Stack

| Layer | Library |
|---|---|
| Framework | Express 4 |
| Auth | Better Auth 1.x |
| Database | Neon PostgreSQL via `postgres.js` |
| Validation | Zod |
| API Docs | Swagger UI + OpenAPI 3 |

---

## Prasyarat

- Node.js ≥ 18
- Akun [Neon](https://neon.tech) dengan project dan database sudah dibuat
- File `.env` sudah diisi (lihat `.env.example`)

---

## Setup Lokal

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Buat file `.env`

```bash
cp .env.example .env
```

Isi semua nilai di `.env`:

| Key | Cara mendapatkan |
|---|---|
| `DATABASE_URL` | Neon Dashboard → Project → Connection String |
| `BETTER_AUTH_SECRET` | Jalankan: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `FRONTEND_URL` | URL frontend kamu, default `http://localhost:5173` |
| `SEED_*` | Isi email, password, dan nama untuk 5 akun test |

### 3. Jalankan migrasi database

Perintah ini membuat semua tabel di Neon. Aman dijalankan ulang.

```bash
node scripts/migrate.js
```

**Catatan:** Better Auth perlu membuat tabelnya sendiri juga. Jalankan sekali setelah migrasi:

```bash
npx better-auth migrate
```

Atau biarkan Better Auth auto-migrate saat server pertama kali jalan (tergantung konfigurasi).

### 4. Seed data awal

```bash
node scripts/seed.js
```

Ini membuat:
- 5 kategori
- 20 kursus (sesuai `context/data_courses.md`)
- 6 benefits
- 2 akun admin + 3 akun user (dari variabel `SEED_*` di `.env`)

### 5. Jalankan server

```bash
npm run dev
```

Server berjalan di `http://localhost:3000`.

---

## Dokumentasi API

Swagger UI tersedia di: `http://localhost:3000/api-docs`

---

## Urutan Migrasi (Penting)

```
1. node scripts/migrate.js        ← buat tabel aplikasi
2. npx better-auth migrate        ← buat tabel auth (user, session, account, verification)
3. node scripts/seed.js           ← isi data awal
4. npm run dev                    ← jalankan server
```

---

## Struktur Folder

```
backend/
├── scripts/
│   ├── migrate.js        # Jalankan migration.sql ke Neon
│   ├── migration.sql     # DDL semua tabel aplikasi
│   └── seed.js           # Seed categories, courses, benefits, users
├── src/
│   ├── config/
│   │   └── env.js        # Environment config (throws jika var wajib tidak ada)
│   ├── db/
│   │   └── db.js         # Koneksi postgres.js ke Neon
│   ├── lib/
│   │   └── auth.js       # Better Auth instance
│   ├── middleware/
│   │   ├── authGuard.js  # requireAuth, requireAdmin
│   │   ├── errorHandler.js
│   │   └── validate.js   # Zod validation middleware
│   ├── routes/
│   │   ├── auth.js       # GET /api/me, PATCH /api/profile
│   │   ├── users.js      # /api/admin/users CRUD
│   │   ├── categories.js
│   │   ├── courses.js
│   │   ├── benefits.js
│   │   ├── wishlist.js
│   │   ├── orders.js
│   │   └── swagger.js    # Serves /api-docs
│   ├── swagger/
│   │   └── openapi.yaml
│   ├── app.js            # Express app setup
│   └── server.js         # Entry point
├── .env.example
├── .gitignore
└── package.json
```

---

## Endpoints Ringkas

| Method | Path | Auth | Keterangan |
|---|---|---|---|
| GET | `/api/health` | — | Health check |
| POST | `/api/auth/sign-up/email` | — | Register |
| POST | `/api/auth/sign-in/email` | — | Login |
| POST | `/api/auth/sign-out` | — | Logout |
| GET | `/api/auth/get-session` | — | Session info |
| GET | `/api/me` | user | Current user + profile |
| PATCH | `/api/profile` | user | Update profil sendiri |
| GET | `/api/admin/users` | admin | List semua user |
| POST | `/api/admin/users` | admin | Buat user |
| PATCH | `/api/admin/users/:id` | admin | Update user |
| DELETE | `/api/admin/users/:id` | admin | Hapus user |
| GET | `/api/categories` | — | List kategori |
| POST | `/api/categories` | admin | Buat kategori |
| PATCH | `/api/categories/:id` | admin | Update kategori |
| DELETE | `/api/categories/:id` | admin | Hapus kategori |
| GET | `/api/courses` | — | List kursus (filter, sort, paginasi) |
| GET | `/api/courses/:slug` | — | Detail kursus |
| POST | `/api/courses` | admin | Buat kursus |
| PATCH | `/api/courses/:id` | admin | Update kursus |
| DELETE | `/api/courses/:id` | admin | Hapus kursus |
| GET | `/api/benefits` | — | List benefits |
| POST | `/api/benefits` | admin | Buat benefit |
| PATCH | `/api/benefits/:id` | admin | Update benefit |
| DELETE | `/api/benefits/:id` | admin | Hapus benefit |
| GET | `/api/wishlist` | user | Wishlist sendiri |
| POST | `/api/wishlist/:courseId` | user | Tambah ke wishlist |
| DELETE | `/api/wishlist/:courseId` | user | Hapus dari wishlist |
| GET | `/api/orders` | user | Riwayat pembelian |
| POST | `/api/orders/:courseId` | user | Beli/enroll kursus |
| GET | `/api/orders/check/:courseId` | user | Cek status enroll |

---

## Deploy ke Vercel (Nanti)

1. Push folder `backend` ke repo
2. Buat project baru di Vercel, root directory = `backend`
3. Set semua env vars di Vercel Dashboard (JANGAN tambahkan `SEED_*` ke Vercel)
4. Tambahkan `vercel.json` di `backend/`:

```json
{
  "version": 2,
  "builds": [{ "src": "src/server.js", "use": "@vercel/node" }],
  "routes": [{ "src": "/(.*)", "dest": "src/server.js" }]
}
```

5. Deploy: `vercel --prod`
6. Jalankan migrasi dan seed dari lokal dengan `DATABASE_URL` Neon yang sama

---

## Catatan Keamanan

- `DATABASE_URL` dan `BETTER_AUTH_SECRET` **tidak boleh** masuk ke repo
- Password seed tidak di-commit — semua dari `.env`
- Hash password dikelola sepenuhnya oleh Better Auth
- Role `admin` tidak bisa di-set oleh user biasa melalui API
- Admin tidak bisa menghapus dirinya sendiri atau menghapus admin terakhir

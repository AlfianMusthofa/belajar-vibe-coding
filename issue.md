# Planning: Setup Project Baru (ElysiaJS + Drizzle + MySQL + Bun)

Document ini berisi rencana dan instruksi tingkat tinggi (*high-level*) untuk membangun project baru menggunakan runtime Bun, framework ElysiaJS, Drizzle ORM, dan database MySQL.

---

## 🎯 Tujuan Project
Membangun fondasi web service backend yang cepat, terstruktur, dan type-safe di folder ini.

---

## 📌 High-Level Execution Plan

### 1. Inisialisasi Project
- Inisialisasi project baru menggunakan **Bun** di direktori ini (`bun init` atau `bun create elysia`).
- Atur file `package.json` dan struktur root awal.

### 2. Instalasi Dependency
- **Core Framework:** Install `elysia`.
- **Database & ORM:** Install `drizzle-orm` dan driver `mysql2`.
- **Dev Dependencies:** Install `drizzle-kit` untuk kelola migrasi dan skema database.

### 3. Konfigurasi Environment & Database Connection
- Buat file `.env` untuk menyimpan variabel koneksi database MySQL (`DATABASE_URL` atau detail host, port, user, password, db name).
- Buat file konfigurasi Drizzle (`drizzle.config.ts`).
- Buat instance koneksi database Drizzle yang siap digunakan oleh aplikasi.

### 4. Setup Skema Database & Migrasi
- Buat direktori skema (misal: `src/db/schema.ts`).
- Definisi tabel awal menggunakan Drizzle ORM.
- Jalankan perintah generator/migrasi Drizzle untuk menyinkronkan skema ke MySQL.

### 5. Struktur Direktori & Endpoint Utama
- Susun struktur folder aplikasi (`src/routes`, `src/db`, `src/index.ts`).
- Buat server entrypoint menggunakan ElysiaJS (`src/index.ts`).
- Buat endpoint dasar (health check / root route) untuk verifikasi server berjalan.

### 6. Pengujian & Verifikasi
- Jalankan aplikasi dengan dev server Bun (`bun dev` atau `bun run src/index.ts`).
- Pastikan server ElysiaJS dapat menerima request dan koneksi ke MySQL berhasil.

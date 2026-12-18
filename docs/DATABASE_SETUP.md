# DATABASE SETUP — Supabase PostgreSQL

Panduan koneksi Supabase untuk RASHYA Portfolio. Dokumen ini sudah
diperbarui mengikuti dokumentasi Supabase terbaru (pemisahan koneksi
runtime vs migrasi, TLS, dan pengamanan RLS di dalam migrasi awal).

**Status proyek saat ini:**

- Project Supabase sudah ada (ref: `nybfnerozwtqowjllyiu`), bucket
  `rashya-media` sudah dibuat.
- Database production **masih 0 tabel dan 0 riwayat migrasi** — migrasi
  awal SENGAJA belum diterapkan sampai pengamanan selesai (sudah selesai
  dan teruji; lihat LANGKAH 5).
- Migrasi awal (`20261217_141833_initial_schema`) sudah diamankan dan
  diuji penuh pada PostgreSQL sementara yang terisolasi.

## Pemetaan koneksi (PENTING — dua koneksi, dua kegunaan)

Sesuai dokumentasi Supabase, ada dua jalur koneksi yang **tidak boleh
dicampur**:

| Variabel | Koneksi | Dipakai di | Kegunaan |
| --- | --- | --- | --- |
| `DATABASE_URL` | **Transaction pooler** — port `6543` | Vercel (runtime) | Query aplikasi/CMS saat website berjalan. Transaction pooler tidak mendukung prepared statements; driver pg + drizzle yang dipakai Payload mengirim query sebagai unnamed statement sehingga tetap kompatibel. |
| `MIGRATION_DATABASE_URL` | **Session pooler** port `5432` (atau Direct connection `db.<project-ref>.supabase.co:5432`) | **Hanya mesin lokal** | Menjalankan migrasi (`npm run db:migrate`, `db:migrate:status`, `db:migrate:down`, `db:migrate:create`). Supabase merekomendasikan direct/session connection untuk migrasi — jangan memaksa Transaction pooler. |

Aturan tegas:

1. `MIGRATION_DATABASE_URL` **tidak pernah** diisi di Vercel — variabel ini
   hanya hidup di `.env.local` mesin lokal Anda.
2. `DATABASE_URL` untuk **Production** saja di Vercel. Preview deployment
   **tidak boleh** menunjuk database production (lihat
   DEPLOYMENT_GUIDE.md — Isolasi Preview).
3. Jangan menambahkan parameter `?pgbouncer=true&connection_limit=1`
   (parameter gaya Prisma, tidak berlaku untuk driver pg). TLS sudah
   diaktifkan dari `src/payload.config.ts` (setara `sslmode=require`).
4. Development lokal tanpa Supabase memakai SQLite (`rashya-dev.db`) —
   peringatan `[PERINGATAN] DATABASE_URL PostgreSQL belum diset` saat
   `npm run dev` adalah kondisi NORMAL, bukan error.

## LANGKAH 1 — Siapkan `.env.local` (tambahkan, jangan menimpa)

1. Jika `.env.local` **sudah ada** di folder proyek: buka dan
   **tambahkan** variabel yang belum ada. Jangan pernah menimpa/menghapus
   nilai yang sudah berisi.
2. Jika belum ada: buat file baru `.env.local` (bukan menyalin utuh
   `.env.example`) dan isi sesuai LANGKAH 2–3.
3. Satu file saja: semua secret hidup di `.env.local`. **Jangan**
   menduplikasinya ke `.env` tanpa alasan teknis yang sudah diuji —
   Payload CLI (3.97) memuat `.env.local` dengan algoritma yang sama
   seperti Next.js, jadi satu file cukup untuk dev, build, dan migrasi.
4. Jangan pernah meng-commit `.env.local` dan jangan pernah menempelkan
   isinya ke chat/AI/dokumen publik.

Isi akhir `.env.local` (ganti semua `[...]` dengan nilai Anda):

```env
# RUNTIME — Transaction pooler (port 6543)
DATABASE_URL=postgresql://postgres.[PROJECT_REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres

# MIGRASI — Session pooler (port 5432), hanya di mesin lokal
MIGRATION_DATABASE_URL=postgresql://postgres.[PROJECT_REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres

# Secret sesi admin Payload (string acak panjang)
PAYLOAD_SECRET=[STRING_ACAK_PANJANG]

# URL publik production (isi setelah deploy pertama)
NEXT_PUBLIC_SITE_URL=

# Supabase Storage (S3-compatible)
S3_ENDPOINT=https://[PROJECT_REF].supabase.co/storage/v1/s3
S3_REGION=[REGION]
S3_BUCKET=rashya-media
S3_ACCESS_KEY_ID=[ACCESS_KEY_ID]
S3_SECRET_ACCESS_KEY=[SECRET_ACCESS_KEY]
S3_PUBLIC_URL=https://[PROJECT_REF].supabase.co/storage/v1/object/public/rashya-media
```

## LANGKAH 2 — Ambil dua connection string dari Supabase

1. Buka dashboard Supabase project Anda → klik tombol **Connect** (atas).
2. **Transaction pooler / Serverless** (port `6543`) → salin → ini
   `DATABASE_URL`.
3. **Session pooler** (port `5432`) → salin → ini
   `MIGRATION_DATABASE_URL`.
4. Pastikan keduanya memakai format `postgres.<project-ref>` sebagai
   username dan password database Anda sudah terisi.
5. Uji koneksi migrasi (lokal):

   ```powershell
   npm run db:migrate:status
   ```

   Jika muncul tabel status migrasi (bukan error koneksi), koneksi
   Session pooler benar. Jangan jalankan `npm run dev` sebagai alat uji
   koneksi Supabase — dev lokal memang memakai SQLite.

## LANGKAH 3 — Storage S3 (untuk project ini: sudah selesai)

Bucket `rashya-media` sudah tersedia di project Supabase. Yang perlu
dipastikan hanya kredensial S3:

1. **Project Settings → Storage → S3 access keys** → salin
   **Access Key ID** dan **Secret Access Key** ke `.env.local`
   (`S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`). Secret hanya
   ditampilkan sekali — simpan di password manager, bukan di chat.
2. `S3_ENDPOINT`, `S3_REGION`, `S3_PUBLIC_URL` mengikuti pola pada
   LANGKAH 1.

## LANGKAH 4 — Migrasi database: prosedur aman (manual, bukan saat build)

Migrasi **TIDAK dijalankan otomatis saat build/deploy Vercel** (build
command hanya `npm run build`). Migrasi diterapkan manual dari mesin
lokal dengan urutan:

1. **Pre-flight (sekali saja setelah clone / setelah lockfile berubah):**

   ```powershell
   npm install
   ```

   Jangan mengulang `npm install` jika dependency sudah terpasang dan
   konsisten (`package-lock.json` sudah diverifikasi konsisten dengan
   `package.json`).

2. **Periksa status dulu:**

   ```powershell
   npm run db:migrate:status
   ```

   Hasil yang diharapkan: `20261217_141833_initial_schema` dengan kolom
   Ran = No (menandakan belum diterapkan).

3. **Terapkan migrasi:**

   ```powershell
   npm run db:migrate
   ```

   Migrasi berjalan dalam SATU transaksi (78 tabel + pengamanan RLS +
   REVOKE + default privileges bersama-sama) — bila ada yang gagal,
   tidak ada tabel yang tertinggal setengah jalan.

4. **Verifikasi:**

   ```powershell
   npm run db:migrate:status
   ```

   Kolom Ran harus menjadi Yes. Opsional: jalankan query verifikasi di
   Supabase SQL Editor (lihat LANGKAH 5).

5. **Rollback:**

   - Jika database **masih kosong** (belum ada data CMS):
     `npm run db:migrate:down` menghapus seluruh tabel migrasi terakhir
     dengan aman (teruji di PostgreSQL sementara), lalu bisa diterapkan
     ulang kapan saja.
   - Jika database **sudah berisi data**: JANGAN pernah menjalankan
     `down` terhadap production. Rollback dilakukan dari backup
     (pg_dump manual atau fitur backup Supabase), perbaiki migrasi,
     terapkan ulang.
   - Fungsi `down` tidak pernah dijalankan otomatis oleh deploy.

## LANGKAH 5 — Pengamanan yang sudah termasuk dalam migrasi awal

Migrasi awal mengunci database di level role sejak tabel pertama dibuat:

1. **RLS aktif pada seluruh 78 tabel** (termasuk `users` — password hash,
   reset token, `contact_messages`, seluruh tabel internal Payload).
   Tidak ada policy `USING (true)` — tidak ada policy publik sama sekali.
2. **REVOKE ALL** untuk role Data API `anon`, `authenticated`, dan
   `service_role` pada semua tabel, sequence, function, dan schema
   `public` (termasuk `USAGE` schema, karena PG 15+ mewarisi USAGE dari
   role `PUBLIC`).
3. **Default privileges dinetralkan** untuk objek baru buatan role
   `postgres` — tabel/sequence migrasi berikutnya tidak lagi otomatis
   diberikan ke role publik.
4. Payload tetap beroperasi penuh karena terhubung server-side sebagai
   role `postgres` (owner tabel + `BYPASSRLS` di Supabase).

Verifikasi di **Supabase SQL Editor** setelah migrasi diterapkan
(harapkan hasil seperti di kolom kanan):

```sql
-- Semua tabel harus punya RLS: hasil 78
SELECT count(*) FROM pg_tables
WHERE schemaname = 'public' AND rowsecurity;

-- Tidak ada policy publik: hasil 0
SELECT count(*) FROM pg_policies WHERE schemaname = 'public';

-- anon harus ditolak: hasil "permission denied"
SELECT count(*) FROM users; -- jalankan SET ROLE anon; di baris sebelumnya
```

Hasil pengujian penuh pada PostgreSQL sementara (simulasi default
privileges Supabase): seluruh 33 probe keamanan lulus, termasuk uji
siklus penuh migrasi (apply → rollback → apply ulang) — lihat laporan
tahapan koreksi.

## Keamanan

- Jangan pernah membagikan `DATABASE_URL`, `MIGRATION_DATABASE_URL`,
  `PAYLOAD_SECRET`, atau kredensial S3 di chat/publik.
- Payload menangani autentikasi dashboard; **jangan** memakai Supabase
  anon key untuk mengakses tabel Payload dari browser — akses Data API
  publik memang sudah dicabut oleh migrasi.
- Kredensial S3 hanya hidup di server (env), tidak pernah ke client.
- Jangan mengubah kredensial database Supabase tanpa memperbarui kedua
  variabel koneksi di `.env.local` sekaligus.

# TROUBLESHOOTING

Kumpulan error yang paling mungkin terjadi beserta penyebab dan solusi.
Prinsip: baca pesan error sampai habis → identifikasi penyebab → perbaiki
di source/config → ulangi pengujian yang gagal.

## 1. Build gagal: `Error: cannot connect to Postgres`

**Penyebab**: `DATABASE_URL` salah, salah port, atau password mengandung
karakter khusus yang belum di-encode.

**Solusi**:
- Pastikan memakai **Transaction pooler port 6543** (bukan 5432 direct).
- Ganti spasi/simbol password: URL-encode `#` → `%23`, `@` → `%40`, dll.
- Pastikan ada `?pgbouncer=true&connection_limit=1&sslmode=require` di ujung.
- Uji ulang di lokal: `npm run dev` tidak boleh menampilkan peringatan database.

## 2. Admin login: `missing secret key`

**Penyebab**: `PAYLOAD_SECRET` kosong.

**Solusi**: isi `PAYLOAD_SECRET` di `.env.local` (lokal) atau Environment
Variables (Vercel), lalu restart server / redeploy.

## 3. Upload media gagal di Vercel (file besar)

**Penyebab**: Vercel serverless membatasi body upload server ±4.5MB.

**Solusi**: kompres gambar sebelum upload (WebP/JPG < 4MB). Untuk file lebih
besar, gunakan client upload atau bagi file. Media tetap tersimpan di Supabase
Storage, bukan di server.

## 4. Gambar tidak tampil setelah upload (URL error)

**Penyebab**: `S3_PUBLIC_URL` salah format, atau bucket tidak publik.

**Solusi**:
- Format benar: `https://<project-ref>.supabase.co/storage/v1/object/public/rashya-media`
- Pastikan bucket `rashya-media` ditandai **Public** di Supabase Storage.
- Pastikan `S3_ENDPOINT` diakhiri `/storage/v1/s3`.

## 5. Perubahan konten tidak muncul di website

**Penyebab**: konten masih **Draft** (belum Publish), atau block/section
**Disabled**, atau section memang kosong sehingga disembunyikan otomatis.

**Solusi**: buka dokumen → panel kanan → klik **Publish**. Cek block di
Homepage Settings dalam keadaan **Enabled** dan isinya tidak kosong.

## 6. `payload migrate` error: cannot find migrations

**Penyebab**: belum ada file migrasi.

**Solusi**:
```powershell
npm run db:migrate:create "initial schema"
```
lalu commit folder `src/migrations/` dan set ulang Build Command di Vercel:
`npm run db:migrate && npm run build`.

## 7. Dev server lokal: `Database file … does not exist` / error sqlite

**Penyebab**: file `rashya-dev.db` korup atau terhapus saat schema berubah.

**Solusi** (hanya development lokal, data lokal hilang — aman):
```powershell
Remove-Item rashya-dev.db
npm run dev
```
Schema akan dibuat ulang otomatis.

## 8. Build error TypeScript setelah mengubah struktur CMS

**Penyebab**: tipe generated belum sinkron dengan perubahan field.

**Solusi**:
```powershell
npm run generate:types
npx tsc --noEmit
```

## 9. Komponen admin kustom error `Can't resolve '@/admin/...'`

**Penyebab**: import map belum diregenerasi setelah menambah/memindahkan
komponen admin.

**Solusi**:
```powershell
npm run generate:importmap
npm run dev
```

## 10. Vanta.js tidak muncul di hero

**Penyebab wajar (by design)**: perangkat tidak mendukung WebGL, browser
dalam mode *prefers-reduced-motion*, atau efek dimatikan di Theme Settings.
Fallback CSS (gradasi) yang tampil.

**Jika ingin mengaktifkan kembali**: cek Theme Settings → **Vanta.js NET
Background** aktif, buka website di browser normal, pastikan WebGL aktif
(`chrome://gpu`).

## 11. Contact form: `Terlalu banyak pesan dikirim`

**Penyebab**: rate limiting 8 pesan / 10 menit / IP (proteksi spam).

**Solusi**: tunggu beberapa menit. Untuk produksi dengan trafik besar,
pertimbangkan menaikkan `MAX_REQUESTS` di `src/lib/rate-limit.ts`.

## 12. Deploy Vercel: `No Framework Detected`

**Solusi**: pastikan `package.json` valid di root repository dan pilih
Framework Preset **Next.js** secara manual di settings project.

## 13. Menurunkan risiko: pencegahan

- Selalu jalankan `npm run lint` dan `npx tsc --noEmit` sebelum push.
- Jangan pernah mengubah skema production dengan reset/drop.
- Simpan perubahan besar di branch, cek Preview Deployment, baru merge.
- Catat setiap error dan solusinya di file ini agar tidak terulang.

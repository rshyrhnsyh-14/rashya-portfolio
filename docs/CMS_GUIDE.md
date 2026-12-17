# CMS GUIDE — Panduan Dashboard RASHYA

Dashboard admin berada di **`/admin`**. Seluruh isi website dikendalikan dari
sini — tanpa menyentuh source code.

## 1. Login Pertama Kali

1. Buka `/admin`.
2. Saat pertama kali (belum ada admin), Payload menampilkan form **Create First
   User** — isi email dan password kuat, lalu submit.
3. Setelah admin pertama dibuat, pendaftaran admin publik **ditutup otomatis**.
4. Login berikutnya memakai email + password tersebut.
5. Salah password 5 kali → akun terkunci 10 menit (proteksi otomatis).

> Database production (Supabase) dimulai kosong — buat admin pertama Anda
> langsung di `/admin` setelah deploy, dengan password yang benar-benar privat.

## 2. Struktur Dashboard

Sidebar dibagi menjadi:

| Grup | Isi |
| --- | --- |
| **Content** | Projects, Articles, Pages |
| **Profile** | Skills, Experiences, Education, Certificates |
| **Configuration** | Site Settings, Homepage Settings, About / Profile, Navigation, Footer, Social Links, Theme Settings, SEO Settings, Contact Settings |
| **System** | Media, Users, Contact Messages |

Beranda dashboard menampilkan **widget Content Summary** (jumlah konten per
collection, jumlah draft, konten terbaru, dan Quick Actions) — semua angka
dihitung langsung dari database.

## 3. Konsep Penting: Draft & Publish

- **Projects, Articles, Pages** mendukung **Draft** (simpan sementara) dan
  **Publish** (tampil ke publik). Tombolnya ada di panel kanan editor dokumen.
- Konten berstatus *Draft* tidak pernah tampil ke pengunjung.
- Administrator yang sedang login bisa melihat draft langsung di website
  (mode preview) lewat tombol **Live Preview** di editor.
- **Trash & Restore**: dokumen yang dihapus masuk Trash (soft delete) dan bisa
  dipulihkan dari tab *Trash* di halaman daftar. Penghapusan permanen hanya
  terjadi lewat Trash secara eksplisit.
- **Collections lain** (Skills, Experiences, dst.) memakai toggle
  **Visible on Website** sebagai pengganti draft.

## 4. Mengatur Homepage (Page Builder)

1. Buka **Configuration → Homepage Settings**.
2. Klik **Add Section** dan pilih jenis block:

   | Block | Sumber konten |
   | --- | --- |
   | Hero | Diisi langsung di block ini (kicker, judul, subtitle, 2 tombol) |
   | About | Otomatis dari global **About / Profile** |
   | Projects | Otomatis dari Projects berstatus *Featured* |
   | Skills / Experience / Education / Certificates | Otomatis dari collection masing-masing |
   | Features | Item diisi di block ini, mendukung animasi **Lottie (JSON)** |
   | Articles | Otomatis artikel terbaru yang publish |
   | Contact | Otomatis dari global **Contact Settings** + form |
   | Text / CTA | Diisi langsung di block ini |

3. Untuk setiap section Anda bisa: **Enabled/Disabled** (sembunyikan tanpa
   hapus), **mengubah urutan** (seret item), dan mengubah heading.
4. Klik **Save**. Section yang kontennya kosong otomatis tidak tampil.

### Menyorot Kata "Rashya" di Hero

Di block Hero, field **Highlighted Word** menentukan kata yang diberi efek
garis animasi Rough Notation. Kosongkan untuk memakai nama website otomatis.

### Animasi Lottie di Features

1. Upload file JSON animasi ke **Media**.
2. Di block Features, buka item feature → pilih file di **Lottie Animation**.
3. Animasi diputar loop lambat (0.6x) dan berhenti saat tidak terlihat.
   Tanpa file Lottie, item memakai ikon sederhana.

## 5. Mengisi Konten Profil

- **Configuration → About / Profile** — nama, role, lokasi, bio singkat,
  bio panjang (rich text), foto portrait, link resume, highlights.
- **Content → Skills** — name, category (grup), proficiency label berbentuk
  kata (contoh: "Harian", "Familiar") — hindari angka level fiktif.
- **Content → Projects** — judul, slug, deskripsi, thumbnail, gallery,
  kategori, teknologi, URL proyek/repository, **Featured** untuk homepage.
- **Content → Articles** — judul, slug, excerpt, konten rich text, cover,
  kategori, tags, tanggal publish, SEO.

## 6. Media Library

**System → Media**: upload gambar (JPG/PNG/WebP) dan file JSON Lottie.
Setiap gambar wajib punya **Alternative Text** (aksesibilitas + SEO).
Di production, semua media tersimpan di Supabase Storage otomatis.

## 7. Pengaturan Global

| Global | Fungsi |
| --- | --- |
| Site Settings | Nama website, monogram huruf logo, tagline, deskripsi |
| Navigation Settings | Link nav kustom; kosongkan = otomatis dari section homepage aktif |
| Footer Settings | Teks copyright, catatan footer, link tambahan |
| Social Links | Icon sosial media di footer |
| Theme Settings | Sakelar efek: Vanta.js, loading screen, scroll animation |
| SEO Settings | Judul/deskripsi default, OG image, handle X |
| Contact Settings | Email/telepon/lokasi publik, status availability, aktif/matikan form |

## 8. Contact Messages

Pesan dari contact form tersimpan di **System → Contact Messages** —
tandai **Read** setelah dibaca. Tidak butuh layanan email; perlindungan spam
(rate limit per IP + honeypot) sudah aktif secara server-side.

## 9. Preview

Saat mengedit Projects/Articles/Pages, tombol **Live Preview** di kanan atas
membuka versi website dengan konten draft yang sedang Anda edit
(hanya terlihat oleh admin yang login).

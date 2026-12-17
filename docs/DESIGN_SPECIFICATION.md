# RASHYA — DESIGN SPECIFICATION

> Catatan penting: Plugin Figma yang tersedia saat ini hanya mendukung pembacaan
> (melihat file, render gambar, komentar), tidak mendukung pembuatan/edit desain.
> Sesuai aturan proyek, desain dijabarkan sebagai **spesifikasi desain** yang
> diterapkan langsung ke implementasi kode — bukan file Figma. Semua nilai di
> bawah ini sudah menjadi sumber kebenaran di `src/app/(frontend)/globals.css`
> (Tailwind 4 `@theme`).

## 1. Konsep

**DARK PREMIUM INTERACTIVE PORTFOLIO** — Obsidian × Oxidized Jade.

Karakter: modern, premium, elegan, minimalis, futuristik, editorial, interaktif.
Bukan template portofolio generik. Setiap elemen punya tujuan visual dan fungsional.

## 2. Color Tokens

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| Background | `#090F0D` | Latar utama halaman |
| Secondary Background | `#101713` | Latar section alternatif |
| Surface | `#17211C` | Kartu, panel glass |
| Elevated Surface | `#202C25` | Elemen terangkat (dropdown, modal) |
| Primary Accent | `#789987` | Jade — aksi utama, highlight, ikon |
| Secondary Accent | `#B29A73` | Emas oksidasi — hover CTA, aksen sekunder |
| Primary Text | `#E6E9E2` | Teks utama |
| Secondary Text | `#A0AAA1` | Teks sekunder / muted |
| Border | `#304039` | Garis, pemisah, outline halus |

Aturan: palet ini bersifat tetap. Tidak ada warna lain di luar derivasi opacity
`color-mix` dari token di atas.

## 3. Typography

| Peran | Font | Catatan |
| --- | --- | --- |
| Display / Judul | **Syne** (400–800) | Karakter kuat, editorial, futuristik |
| Body | **Inter** (variable) | Keterbacaan tinggi, netral |
| Mono / Label | **JetBrains Mono** | Kicker, tanggal, teknologi, micro-label |

Kicker memakai uppercase `0.72rem`, tracking `0.28em`, warna muted.
Judul hero memakai `clamp(2.8rem, 7vw, 5.4rem)`, weight 800, leading 1.02.

## 4. Spacing, Radius, Shadow

- Section padding: `96px` mobile → `128px` desktop (`py-24 sm:py-32`).
- Container: maksimum `1152px`, padding sisi `24px`.
- Radius: kecil `6px`, sedang `12px`, besar `20px`, pill `999px`.
- Shadow: sangat terbatas — hanya untuk nav mengambang saat scroll dan kartu
  saat hover (`0 18px 50px rgba(0,0,0,0.4)`). Tanpa glow berlebihan.

## 5. Liquid Glass (dipakai selektif)

Dua varian utilitas CSS:

- `glass` — blur 18px, saturate 1.3, latar surface 62%, border 72%.
- `glass-strong` — blur 26px, latar surface 82%, untuk nav & panel mobile.

Diterapkan hanya pada: floating navigation, panel menu mobile, kartu monogram
hero, panel contact form, panel CTA. **Dilarang** memakai blur pada semua elemen.

## 6. Komponen

- **Buttons** — primary: pill, latar jade, teks obsidian, hover → gold + glow halus.
  Secondary: pill outline border, teks muted, hover → jade.
- **Navigation** — floating glass pill, monogram R, indikator section aktif,
  menu mobile glass panel, memadat saat scroll.
- **Cards** — proyek (thumbnail 16:10 + teknologi chips), artikel (cover 16:9),
  sertifikat (gambar opsional + verifikasi), skill (grup per kategori).
- **Forms** — input rounded-xl, latar obsidian 60%, fokus ring jade.
- **Modal/Dropdown** — glass-strong, radius 12px, transisi 300ms.
- **Loading state** — spinner ring jade 22px (indeterminate, tanpa fake progress).
- **Empty state** — panel border dashed, ikon, judul, deskripsi, bahasa Indonesia.

## 7. Motion & Interaction

| Interaksi | Spesifikasi |
| --- | --- |
| Scroll reveal | fade + slide 24px, 700ms, ease `cubic-bezier(0.21,0.47,0.32,0.98)`, sekali |
| Stagger | delay bertingkat maks 0.4s per grid |
| Hover kartu | border → jade 50%, shadow, image scale 1.04 (700ms) |
| Vanta.js NET | warna `#789987` di atas `#090F0D`, 14 titik, hanya saat hero terlihat |
| Rough Notation | underline jade, 900ms, satu kali saat judul hero masuk viewport |
| Lottie | loop, kecepatan 0.6x, pause saat di luar viewport |
| Loading screen | monogram R + spinner, ±850ms, sekali per sesi |
| Smooth scroll | CSS native `scroll-behavior: smooth` |

Semua animasi otomatis nonaktif pada `prefers-reduced-motion` (MotionConfig +
media query CSS + guard JS di setiap efek).

## 8. Layout

- Hero: split layout 1.25fr / 0.75fr — tipografi kiri, komposisi monogram glass kanan.
- Section mengikuti ritme editorial: heading kicker + judul + garis aksen 64px.
- Komposisi asimetris di About (portrait + teks), timeline di Experience,
  baris editorial di Education, grid 3 kolom di Projects/Certificates/Features.
- Responsive: 1440/1366/1280 (desktop), 768 (tablet — grid 2 kolom),
  390/375/360 (mobile — satu kolom, menu hamburger glass).

# YORU — Katalog Anime, Game, dan Light Novel

YORU adalah aplikasi web katalog media untuk proyek praktikum Modul 9. Pengguna dapat menjelajahi katalog anime, game, dan light novel, mencari judul, memfilter daftar, melihat detail, serta membuka halaman tonton dan komunitas.

## Fitur

- Beranda dengan pilihan unggulan, rilisan terbaru, daftar populer, dan tautan komunitas.
- Katalog anime dengan kategori ongoing, batch, dan movie.
- Katalog game dan light novel.
- Pencarian serta filter katalog berdasarkan genre, status, atau tahun.
- Halaman detail judul, daftar episode/entri, tab streaming dan unduhan, serta halaman tonton.
- Antarmuka responsif dengan navigasi antarhalaman.

## Teknologi

- Next.js 16 dengan App Router
- React 19 dan TypeScript
- Tailwind CSS 4

Data katalog disimpan di dalam proyek, terutama di `lib/anime.ts` dan `lib/media.ts`. Aplikasi tidak memakai database atau autentikasi. Data game dan light novel merupakan konten demo. Pemutar menggunakan video contoh publik; tautan berkas lokal pada data anime merujuk ke lokasi koleksi di komputer pembuat dan mungkin tidak tersedia di komputer lain.

## Menjalankan secara lokal

Pastikan Node.js dan npm sudah terpasang, lalu jalankan dari direktori proyek:

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser. Untuk membuat build produksi dan menjalankannya:

```bash
npm run build
npm start
```

## Rute aplikasi

| Rute | Halaman |
|---|---|
| `/` | Beranda YORU |
| `/anime` | Katalog anime |
| `/game` | Katalog game |
| `/lightnovel` | Katalog light novel |
| `/cari` | Pencarian katalog |
| `/judul/[slug]` | Detail judul |
| `/tonton/[slug]` | Halaman tonton |
| `/komunitas` | Informasi komunitas |

## Perintah yang tersedia

- `npm run dev` — menjalankan server pengembangan.
- `npm run build` — membuat build produksi.
- `npm start` — menjalankan build produksi.
- `npm run lint` — menjalankan ESLint.
- `npm run generate:anime` — membuat ulang data anime dari koleksi lokal yang dikonfigurasi di `scripts/generate-anime-data.mjs`.

Generator anime saat ini mengharapkan koleksi di `D:/Entertaiment/Anime` dan menulis hasil ke `lib/anime.ts`. Sesuaikan konstanta `ROOT` pada skrip sebelum menjalankannya jika koleksi berada di lokasi lain. Tanpa koleksi tersebut, gunakan data `lib/anime.ts` yang sudah ada.

## Struktur utama

```text
app/          Halaman dan layout Next.js
components/   Komponen antarmuka yang digunakan bersama
lib/          Data katalog dan fungsi bantu
scripts/      Skrip pembuat data anime
```

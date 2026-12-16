# TESTING — Black Box Testing

## Informasi Pengujian

| Item | Keterangan |
|---|---|
| Nama aplikasi | YORU — katalog anime, game, dan light novel |
| Project yang diuji | Modul-9 |
| Metode | Black box testing (input dan keluaran yang terlihat) |
| Alamat | https://webstream-tawny.vercel.app/ |
| Lingkungan | Versi deploy Vercel, dibaca lewat pengambil halaman web (isi HTML), bukan browser interaktif |
| Tanggal | 16 Desember 2026 |
| Status pelaksanaan | Sebagian dieksekusi |

**Batasan:** tampilan visual, klik, pengisian form, tab, pemutar video, dan unduhan belum diuji. Status **Lulus** di bawah berarti isi halaman sesuai pada alamat yang dibuka.

## Tujuan

Memeriksa navigasi, katalog, pencarian dan filter, detail judul, halaman tonton/unduhan, serta komunitas dari sisi pengguna.

## Kasus Uji

| ID | Fitur | Langkah / Input | Hasil yang diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|
| BB-01 | Beranda | Buka `/` | Hero, katalog anime, game, light novel, daftar populer, dan komunitas tampil. | Semua bagian ada. | Lulus |
| BB-02 | Halaman katalog | Buka `/anime`, `/game`, `/lightnovel` | Tiap halaman menampilkan daftar sesuai jenisnya. | Anime 100 judul, Game 4, Light Novel 4. | Lulus |
| BB-03 | Pencarian dengan hasil | Buka `/cari?q=Story%20Rich` | Item yang cocok tampil beserta jumlah hasil. | 1 hasil: Lanternfall. | Lulus |
| BB-04 | Pencarian tanpa hasil | Di `/cari`, cari `zzzzqqq` | Pesan tidak ada hasil dan tindakan reset tampil. | — | Belum diuji |
| BB-05 | Filter genre | Di `/cari`, pilih genre Strategy lalu Terapkan | Hanya item bergenre Strategy yang tampil. | — | Belum diuji |
| BB-06 | Filter status anime | Buka `/anime?status=ongoing`, `batch`, `movie` | Daftar dan label sesuai status. | Ongoing 23, Batch 74, Movie 3 (total 100). Label sesuai filter. | Lulus |
| BB-07 | Filter tahun dan urutan | Di `/anime`, pilih tahun; urutkan Rating tertinggi lalu A–Z | Daftar sesuai tahun dan urutan. | — | Belum diuji |
| BB-08 | Reset filter | Terapkan filter lalu tekan Reset | Katalog kembali ke kondisi awal. | — | Belum diuji |
| BB-09 | Detail judul valid | Buka `/judul/ashfall-protocol` | Informasi, metadata, daftar bab, dan judul terkait tampil. | Sinopsis, informasi, 3 bab, dan 3 game terkait tampil. | Lulus |
| BB-10 | Detail judul tidak valid | Buka `/judul/slug-yang-tidak-ada` | Halaman tidak ditemukan tampil. | Server membalas galat sisi klien; kode status dan tampilan halaman tidak terlihat. | Perlu tindak lanjut |
| BB-11 | Tab Bab/Unduhan | Di halaman detail, pindah antara tab Bab dan Unduhan | Konten berganti sesuai tab. | — | Belum diuji |
| BB-12 | Fragmen unduhan | Buka `/judul/ashfall-protocol#unduh` | Tab Unduhan terpilih saat halaman dimuat. | — | Belum diuji |
| BB-13 | Halaman tonton | Buka `/tonton/ashfall-protocol?ep=2` | Judul dan bab yang dipilih dimuat. | Bab 2 tampil, ada navigasi Bab 1 dan 3, sumber video contoh Big Buck Bunny. Pemutaran belum dicoba. | Lulus |
| BB-14 | Komunitas | Buka `/komunitas`, periksa tautan kanal | Informasi kanal tampil dan tautan menuju kanal YORU. | Informasi, aturan, dan FAQ tampil, tetapi tautan hanya ke domain utama Discord, WhatsApp, Telegram, dan X. | Gagal |
| BB-15 | Navigasi kembali | Dari halaman detail, klik breadcrumb Beranda atau Game | Pengguna sampai di halaman tujuan. | Tautan breadcrumb tersedia, belum diklik. | Belum diuji |

## Temuan Tambahan

| No | Temuan | Saran |
|---|---|---|
| 1 | Tombol "Unduh sekarang" dan "Unduh" pada daftar bab mengarah ke halaman pemutar `/tonton/...`. | Ubah label menjadi "Putar/Buka", atau arahkan ke `#unduh`. |
| 2 | *Chainsaw Man: Reze-hen* adalah film tetapi berstatus Batch. | Ubah status menjadi Movie. |
| 3 | Judul seperti "HTDBD", "SSnD", "KzkOujo", dan "Saekano S2 720p" masih seperti nama berkas. | Gunakan judul lengkap. |
| 4 | Salah eja: "Ao no Excorcist" dan "The Begining After The End". | Ubah menjadi "Exorcist" dan "Beginning". |
| 5 | Sebagian slug terpotong, misalnya berakhiran `-` atau `-w`. | Potong slug di batas kata. |

## Ringkasan Hasil

| Total kasus | Lulus | Gagal | Perlu tindak lanjut | Belum diuji |
|---:|---:|---:|---:|---:|
| 15 | 6 | 1 | 1 | 7 |

## Cara Melengkapi

Jalankan BB-04, 05, 07, 08, 10, 11, 12, dan 15 di browser. Isi "Hasil aktual" dan "Status", lalu perbarui ringkasan.

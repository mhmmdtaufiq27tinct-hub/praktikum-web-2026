/**
 * Katalog YORU.
 *
 * Katalog anime disusun otomatis dari koleksi lokal di D:/Entertaiment/Anime
 * (lihat scripts/generate-anime-data.mjs): judul, daftar episode, ukuran, dan
 * tanggal diambil dari berkas asli. Data game dan light novel di bawahnya masih
 * konten demo fiktif untuk keperluan praktikum. Pemutar video memakai berkas
 * contoh publik (Big Buck Bunny) karena peramban tidak bisa memutar berkas disk.
 */

import { anime } from "./anime";

export const DEMO_STREAM =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export type Kind = "anime" | "game" | "lightnovel";
export type Status = "ongoing" | "batch" | "complete" | "movie";

export type Entry = {
  number: number;
  title: string;
  duration: string;
  releasedAt: string;
};

export type DownloadOption = {
  quality: string;
  format: string;
  size: string;
  label: string;
  url: string;
  note?: string;
};

export type Palette = {
  from: string;
  to: string;
  glow: string;
};

export type MediaItem = {
  slug: string;
  kind: Kind;
  title: string;
  subtitle: string;
  glyph: string;
  tagline: string;
  synopsis: string;
  genres: string[];
  year: number;
  rating: number;
  status: Status;
  creator: string;
  creatorLabel: string;
  format: string;
  season: string;
  episodes: Entry[];
  downloads: DownloadOption[];
  palette: Palette;
  featured?: boolean;
  addedAt: string;
  trendingRank?: number;
};

const download = (
  quality: string,
  format: string,
  size: string,
  label: string,
  note?: string,
): DownloadOption => ({
  quality,
  format,
  size,
  label,
  note,
  url: DEMO_STREAM,
});

export const media: MediaItem[] = [
  ...anime,

  /* ─────────────────────────────── GAME ─────────────────────────────── */
  {
    slug: "ashfall-protocol",
    kind: "game",
    title: "Ashfall Protocol",
    subtitle: "ASHFALL // PROTOCOL",
    glyph: "灰",
    tagline: "Kota terakhir di bawah abu, dan protokol yang tidak boleh dijalankan.",
    synopsis:
      "Sebuah kota bunker bernama Cradle berdiri di bawah lapisan abu selama tiga generasi. Ketika sistem penjaga mulai menjalankan protokol yang seharusnya tidak pernah aktif, kamu—seorang kurir udara—harus menembus distrik terlarang, membongkar jaringan AI yang mengatur kota, dan memutuskan apakah Cradle layak diselamatkan.",
    genres: ["Action RPG", "Open World", "Sci-Fi"],
    year: 2026,
    rating: 9.0,
    status: "ongoing",
    creator: "Gravity Forge",
    creatorLabel: "Developer",
    format: "PC · PS5 · Xbox Series",
    season: "Rilis 2026",
    episodes: [
      { number: 1, title: "Bab I — Kurir Terakhir", duration: "6–8 jam", releasedAt: "2026-09-18" },
      { number: 2, title: "Bab II — Distrik Berkarat", duration: "8–10 jam", releasedAt: "2026-10-30" },
      { number: 3, title: "Bab III — Protokol Abu", duration: "10–12 jam", releasedAt: "2026-11-27" },
    ],
    downloads: [
      download("PC", "ZIP", "42 GB", "Full Build · Repack", "Update 1.3 · bahasa Indonesia"),
      download("PS5", "PKG", "38 GB", "Full Build", "Region ALL"),
      download("PC", "ZIP", "8 GB", "Update 1.3", "Patch saja"),
    ],
    palette: { from: "#ff8a3d", to: "#1b0d06", glow: "#ffb27a" },
    featured: true,
    addedAt: "2026-11-27T08:00:00.000Z",
    trendingRank: 6,
  },
  {
    slug: "lanternfall",
    kind: "game",
    title: "Lanternfall",
    subtitle: "A Tale of Falling Light",
    glyph: "灯",
    tagline: "Setiap lentera yang kau nyalakan, satu kenangan kembali.",
    synopsis:
      "Sebuah game puzzle-adventure tentang seorang pemelihara lentera di kota yang kehilangan cahayanya. Nyatakan lentera di tempat yang tepat untuk memanggil kembali jalanan, jembatan, dan orang-orang yang pernah tinggal di sana. Tidak ada musuh—hanya teka-teki, musik, dan kenangan yang perlahan menyala.",
    genres: ["Adventure", "Puzzle", "Story Rich"],
    year: 2025,
    rating: 8.6,
    status: "complete",
    creator: "Mosslight Studio",
    creatorLabel: "Developer",
    format: "PC · Switch",
    season: "Rilis 2025",
    episodes: [
      { number: 1, title: "Kota Tanpa Cahaya", duration: "4 jam", releasedAt: "2025-03-14" },
      { number: 2, title: "Jembatan Kenangan", duration: "5 jam", releasedAt: "2025-05-02" },
      { number: 3, title: "Festival Lentera", duration: "6 jam", releasedAt: "2025-07-11" },
    ],
    downloads: [
      download("PC", "ZIP", "6.4 GB", "Full Build", "Termasuk soundtrack"),
      download("Switch", "NSP", "4.1 GB", "Full Build", "Firmware 18+"),
      download("PC", "ZIP", "3.2 GB", "Demo", "Tiga bab pertama"),
    ],
    palette: { from: "#ffd479", to: "#241505", glow: "#ffe9b8" },
    addedAt: "2026-11-22T11:25:00.000Z",
  },
  {
    slug: "starforge-tactics",
    kind: "game",
    title: "Starforge Tactics",
    subtitle: "STARFORGE // TACTICS",
    glyph: "星",
    tagline: "Bangun armada, tulis ulang konstelasi.",
    synopsis:
      "Strategi taktis berbasis giliran di galaksi yang runtuh. Setiap kapal yang kau bangun mengubah peta bintang; setiap aliansi yang kau putus memindahkan satu rasi. Tidak ada dua kampanye yang sama, karena medan perangnya sendiri bereaksi terhadap keputusanmu.",
    genres: ["Strategy", "Roguelike", "Turn-Based"],
    year: 2026,
    rating: 8.8,
    status: "ongoing",
    creator: "Ninefold Games",
    creatorLabel: "Developer",
    format: "PC · Mac · Linux",
    season: "Early Access 2026",
    episodes: [
      { number: 1, title: "Musim 1 — Rasi Pertama", duration: "20 jam", releasedAt: "2026-06-02" },
      { number: 2, title: "Musim 2 — Perang Orbit", duration: "25 jam", releasedAt: "2026-09-15" },
    ],
    downloads: [
      download("PC", "ZIP", "12 GB", "Early Access", "Build 0.9.4"),
      download("Mac", "DMG", "13 GB", "Early Access", "Apple Silicon"),
      download("Linux", "TAR", "11 GB", "Early Access", "Build 0.9.4"),
    ],
    palette: { from: "#7cf5d0", to: "#04231d", glow: "#b0ffe9" },
    addedAt: "2026-11-25T07:55:00.000Z",
    trendingRank: 7,
  },
  {
    slug: "ronin-zero",
    kind: "game",
    title: "Ronin Zero",
    subtitle: "浪人ゼロ",
    glyph: "零",
    tagline: "Tidak ada tingkat kesulitan. Hanya jarak antara kau dan pedangmu.",
    synopsis:
      "Action game bertema duel satu lawan satu di Jepang futuristik. Setiap pertarungan selesai dalam tiga tebasan jika kau tepat waktu, atau tiga detik jika kau salah. Tidak ada level, tidak ada upgrade—hanya penguasaan ritme, jarak, dan keberanian untuk menyerang lebih dulu.",
    genres: ["Action", "Souls-like", "Difficult"],
    year: 2024,
    rating: 8.3,
    status: "complete",
    creator: "Iron Koi",
    creatorLabel: "Developer",
    format: "PC · PS5",
    season: "Rilis 2024",
    episodes: [
      { number: 1, title: "Duel 01 — Baja Pertama", duration: "2 jam", releasedAt: "2024-02-16" },
      { number: 2, title: "Duel 02 — Hujan di Baja", duration: "3 jam", releasedAt: "2024-04-05" },
      { number: 3, title: "Duel 03 — Zero", duration: "4 jam", releasedAt: "2024-06-21" },
    ],
    downloads: [
      download("PC", "ZIP", "18 GB", "Full Build", "Termasuk mode Boss Rush"),
      download("PS5", "PKG", "16 GB", "Full Build", "Region ALL"),
      download("PC", "ZIP", "2 GB", "Soundtrack", "FLAC · 24 trek"),
    ],
    palette: { from: "#ff5f6d", to: "#1a0508", glow: "#ff9aa2" },
    addedAt: "2026-11-15T13:05:00.000Z",
  },

  /* ──────────────────────────── LIGHT NOVEL ─────────────────────────── */
  {
    slug: "lantern-of-forgotten-names",
    kind: "lightnovel",
    title: "The Lantern of Forgotten Names",
    subtitle: "忘れ名の灯籠",
    glyph: "名",
    tagline: "Setiap nama yang terlupakan menyalakan satu lentera.",
    synopsis:
      "Di kota pelabuhan Yomizuki, lentera di tepi laut menyala setiap kali seseorang melupakan nama. Seorang penjaga lentera bernama Itsuki mencatat setiap nama yang hilang—sampai suatu pagi, namanya sendiri muncul di buku catatan. Untuk mengambilnya kembali, ia harus menelusuri kenangan orang-orang yang pernah ia lupakan.",
    genres: ["Fantasy", "Mystery", "Slice of Life"],
    year: 2026,
    rating: 9.2,
    status: "ongoing",
    creator: "Rin Aozora",
    creatorLabel: "Penulis",
    format: "Light Novel · 5 Volume",
    season: "Volume 5 · 2026",
    episodes: [
      { number: 1, title: "Lentera Pertama", duration: "42 halaman", releasedAt: "2026-03-01" },
      { number: 2, title: "Nama di Buku Catatan", duration: "38 halaman", releasedAt: "2026-04-12" },
      { number: 3, title: "Pelabuhan yang Lupa", duration: "45 halaman", releasedAt: "2026-05-24" },
      { number: 4, title: "Itsuki", duration: "40 halaman", releasedAt: "2026-07-06" },
      { number: 5, title: "Lentera Terakhir", duration: "48 halaman", releasedAt: "2026-08-18" },
    ],
    downloads: [
      download("PDF", "PDF", "8.2 MB", "Volume 1–5", "Ilustrasi berwarna · bahasa Indonesia"),
      download("EPUB", "EPUB", "5.6 MB", "Volume 1–5", "Responsif untuk e-reader"),
      download("PDF", "PDF", "2.1 MB", "Volume 5", "Rilis terbaru"),
    ],
    palette: { from: "#ffb86b", to: "#1e1206", glow: "#ffd9a8" },
    featured: true,
    addedAt: "2026-11-30T06:30:00.000Z",
    trendingRank: 8,
  },
  {
    slug: "senja-di-balik-kabut",
    kind: "lightnovel",
    title: "Senja di Balik Kabut",
    subtitle: "霧の向こうの夕暮れ",
    glyph: "霧",
    tagline: "Surat yang selalu sampai setelah senja.",
    synopsis:
      "Seorang siswa SMA di kota pegunungan menerima surat tanpa pengirim setiap kali kabut turun. Isinya selalu tentang hal-hal yang belum terjadi—dan selalu benar. Ketika surat terakhir menuliskan nama seseorang yang belum ia kenal, ia memutuskan untuk mendaki gunung dan mencari pengirimnya.",
    genres: ["Drama", "Romance", "Mystery"],
    year: 2024,
    rating: 8.7,
    status: "complete",
    creator: "Nadia Prameswari",
    creatorLabel: "Penulis",
    format: "Novel · 1 Volume",
    season: "Edisi Lengkap",
    episodes: [
      { number: 1, title: "Surat Pertama", duration: "36 halaman", releasedAt: "2024-01-20" },
      { number: 2, title: "Kabut di Lereng", duration: "44 halaman", releasedAt: "2024-02-17" },
      { number: 3, title: "Nama yang Belum Ada", duration: "39 halaman", releasedAt: "2024-03-16" },
      { number: 4, title: "Senja", duration: "52 halaman", releasedAt: "2024-04-13" },
    ],
    downloads: [
      download("PDF", "PDF", "6.8 MB", "Edisi Lengkap", "Bonus cerita sampingan"),
      download("EPUB", "EPUB", "4.2 MB", "Edisi Lengkap", "Responsif untuk e-reader"),
    ],
    palette: { from: "#9bb8ff", to: "#0a1024", glow: "#cdd9ff" },
    addedAt: "2026-11-19T20:10:00.000Z",
  },
  {
    slug: "hollow-signal-side-stories",
    kind: "lightnovel",
    title: "Hollow Signal: Side Stories",
    subtitle: "ホロウ・シグナル 短編集",
    glyph: "側",
    tagline: "Tujuh cerita pendek dari frekuensi yang sama.",
    synopsis:
      "Kumpulan cerita sampingan dari dunia Hollow Signal. Tujuh operator, tujuh malam, satu sinyal yang tidak pernah berhenti mengudara. Setiap cerita bisa dibaca mandiri, tetapi jika dibaca berurutan, semuanya membentuk satu percakapan yang sengaja disembunyikan dari serial utamanya.",
    genres: ["Sci-Fi", "Anthology", "Drama"],
    year: 2026,
    rating: 8.5,
    status: "ongoing",
    creator: "Orbit Frame",
    creatorLabel: "Penulis",
    format: "Light Novel · 7 Cerita",
    season: "Rilis Bertahap",
    episodes: [
      { number: 1, title: "Operator 004", duration: "22 halaman", releasedAt: "2026-09-01" },
      { number: 2, title: "Frekuensi Ibu", duration: "26 halaman", releasedAt: "2026-09-29" },
      { number: 3, title: "Stasiun Terakhir", duration: "24 halaman", releasedAt: "2026-10-27" },
      { number: 4, title: "Yang Menjawab", duration: "28 halaman", releasedAt: "2026-11-24" },
    ],
    downloads: [
      download("PDF", "PDF", "4.4 MB", "Cerita 1–4", "Ilustrasi hitam-putih"),
      download("EPUB", "EPUB", "2.8 MB", "Cerita 1–4", "Responsif untuk e-reader"),
    ],
    palette: { from: "#68e0ff", to: "#071c2b", glow: "#a8f0ff" },
    addedAt: "2026-11-23T09:35:00.000Z",
  },
  {
    slug: "penjaga-perpustakaan-langit",
    kind: "lightnovel",
    title: "Penjaga Perpustakaan Langit",
    subtitle: "天空図書館の番人",
    glyph: "天",
    tagline: "Setiap buku di sini adalah langit dari dunia yang sudah selesai.",
    synopsis:
      "Di atas awan terdapat perpustakaan yang menyimpan langit dari dunia-dunia yang telah selesai. Seorang penjaga baru ditugaskan untuk merapikan rak—tetapi ia menemukan satu buku yang langitnya masih berputar, dan satu nama yang tercatat sebagai pembacanya sendiri.",
    genres: ["Fantasy", "Adventure", "Philosophy"],
    year: 2023,
    rating: 8.9,
    status: "complete",
    creator: "Aoi Kanzaki",
    creatorLabel: "Penulis",
    format: "Novel · 2 Volume",
    season: "Edisi Lengkap",
    episodes: [
      { number: 1, title: "Rak Pertama", duration: "48 halaman", releasedAt: "2023-05-10" },
      { number: 2, title: "Langit yang Masih Berputar", duration: "52 halaman", releasedAt: "2023-06-14" },
      { number: 3, title: "Nama Pembaca", duration: "46 halaman", releasedAt: "2023-07-19" },
    ],
    downloads: [
      download("PDF", "PDF", "11.4 MB", "Volume 1–2", "Ilustrasi berwarna"),
      download("EPUB", "EPUB", "7.1 MB", "Volume 1–2", "Responsif untuk e-reader"),
    ],
    palette: { from: "#b9a0ff", to: "#140a2b", glow: "#d9c8ff" },
    addedAt: "2026-11-10T17:50:00.000Z",
  },
];

export const genres = Array.from(
  new Set(media.flatMap((item) => item.genres)),
).sort();

export const years = Array.from(new Set(media.map((item) => item.year))).sort(
  (a, b) => b - a,
);

export const communities = [
  {
    name: "Discord",
    handle: "YORU // The Midnight Lounge",
    description:
      "Tempat ngobrol harian, nonton bareng, dan channel khusus spoiler. Ada voice room yang hidup setiap malam rilis.",
    cta: "Gabung server",
    href: "https://discord.gg/",
    stat: "12.4k anggota",
    glyph: "◈",
    accent: "#8b9cff",
  },
  {
    name: "WhatsApp",
    handle: "YORU // Update & Rilis",
    description:
      "Grup pengumuman rilis batch, jadwal episode, dan tautan unduhan terbaru. Tenang, notifikasinya cuma saat ada rilis.",
    cta: "Masuk grup",
    href: "https://chat.whatsapp.com/",
    stat: "4.8k anggota",
    glyph: "◉",
    accent: "#7ee2a8",
  },
  {
    name: "Telegram",
    handle: "YORU // Mirror Channel",
    description:
      "Kanal cadangan untuk tautan mirror dan arsip episode lama. Cocok kalau ingin menyimpan berkas untuk ditonton nanti.",
    cta: "Buka kanal",
    href: "https://t.me/",
    stat: "9.1k anggota",
    glyph: "◎",
    accent: "#7cd4ff",
  },
  {
    name: "X / Twitter",
    handle: "@yoru.stream",
    description:
      "Pengumuman singkat, cuplikan frame, dan jadwal tayang. Tempat pertama kami mengabarkan sesuatu yang baru.",
    cta: "Ikuti akun",
    href: "https://x.com/",
    stat: "21.7k pengikut",
    glyph: "✕",
    accent: "#ff9a6b",
  },
];

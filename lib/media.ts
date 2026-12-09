import { media, type Kind, type MediaItem, type Status } from "./data";

export const kindMeta: Record<
  Kind,
  {
    label: string;
    plural: string;
    route: string;
    glyph: string;
    verb: string;
    entryLabel: string;
    blurb: string;
  }
> = {
  anime: {
    label: "Anime",
    plural: "Anime",
    route: "/anime",
    glyph: "ア",
    verb: "Tonton",
    entryLabel: "Episode",
    blurb:
      "Serial mingguan, batch lengkap, dan movie. Pilih yang sedang tayang, habisi satu musim, atau tonton satu film dalam semalam.",
  },
  game: {
    label: "Game",
    plural: "Game",
    route: "/game",
    glyph: "ゲ",
    verb: "Unduh",
    entryLabel: "Bab",
    blurb:
      "Dari action RPG open world hingga puzzle yang tenang. Build terbaru, repack, dan patch dalam satu tempat.",
  },
  lightnovel: {
    label: "Light Novel",
    plural: "Light Novel",
    route: "/lightnovel",
    glyph: "ノ",
    verb: "Baca",
    entryLabel: "Chapter",
    blurb:
      "Cerita yang lebih panjang dari satu episode. Format PDF dan EPUB, siap dibaca di mana saja.",
  },
};

export const statusLabels: Record<Status, string> = {
  ongoing: "Ongoing",
  batch: "Batch",
  complete: "Tamat",
  movie: "Movie",
};

export const statusLabel = (status: Status) => statusLabels[status];

export const animeStatusGroups: { status: Status; label: string; description: string }[] = [
  {
    status: "ongoing",
    label: "Ongoing",
    description: "Episode baru setiap pekan",
  },
  {
    status: "batch",
    label: "Batch",
    description: "Satu musim, sekali unduh",
  },
  {
    status: "movie",
    label: "Movie",
    description: "Film layar lebar dan OVA",
  },
];

export const latestByKind = (kind: Kind) =>
  media
    .filter((item) => item.kind === kind)
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt));

export const animeByStatus = (status: Status) =>
  latestByKind("anime").filter((item) => item.status === status);

export const getBySlug = (slug: string) =>
  media.find((item) => item.slug === slug);

export const trending = () =>
  media
    .filter((item) => item.trendingRank)
    .sort((a, b) => (a.trendingRank ?? 99) - (b.trendingRank ?? 99));

export const featured = () => media.filter((item) => item.featured);

export const related = (item: MediaItem, limit = 3) => {
  const sameKind = media.filter(
    (entry) => entry.slug !== item.slug && entry.kind === item.kind,
  );
  const byGenre = sameKind.filter((entry) =>
    entry.genres.some((genre) => item.genres.includes(genre)),
  );
  return [...byGenre, ...sameKind.filter((entry) => !byGenre.includes(entry))]
    .slice(0, limit);
};

export type SortKey = "terbaru" | "rating" | "judul";

export type FilterInput = {
  kind?: Kind;
  q?: string;
  genre?: string;
  status?: Status;
  year?: number;
  sort?: SortKey;
};

export const searchMedia = ({
  kind,
  q = "",
  genre = "",
  status,
  year,
  sort = "terbaru",
}: FilterInput): MediaItem[] => {
  const needle = q.trim().toLowerCase();

  return media
    .filter((item) => (kind ? item.kind === kind : true))
    .filter((item) => (genre ? item.genres.includes(genre) : true))
    .filter((item) => (status ? item.status === status : true))
    .filter((item) => (year ? item.year === year : true))
    .filter((item) => {
      if (!needle) return true;
      return [item.title, item.subtitle, item.tagline, item.synopsis, item.creator, ...item.genres]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    })
    .sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "judul") return a.title.localeCompare(b.title);
      return b.addedAt.localeCompare(a.addedAt);
    });
};

const monthNames = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export const formatDate = (iso: string) => {
  const date = new Date(iso);
  return `${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
};

export const relativeDay = (iso: string) => {
  const days = Math.round((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days <= 0) return "hari ini";
  if (days === 1) return "kemarin";
  if (days < 7) return `${days} hari lalu`;
  if (days < 30) return `${Math.floor(days / 7)} pekan lalu`;
  return `${Math.floor(days / 30)} bulan lalu`;
};

export const totalEntries = media.reduce(
  (total, item) => total + item.episodes.length,
  0,
);

/**
 * Generator katalog anime dari koleksi lokal.
 *
 * Sumber: D:/Entertaiment/Anime
 *   - OnGoing  -> status "ongoing"
 *   - Batch    -> status "batch"
 *   - TV       -> status "batch"
 *   - Movie    -> status "movie"
 *
 * Yang diambil langsung dari disk: nama judul, daftar berkas episode, ukuran,
 * resolusi/format, dan tanggal berkas. Metadata tambahan (genre, tahun, studio,
 * sinopsis) diambil dari AniList hanya bila judulnya cocok; jika tidak cocok,
 * entri memakai keterangan faktual dari folder tanpa mengarang detail.
 *
 * Jalankan: node scripts/generate-anime-data.mjs
 */

import fs from "node:fs/promises";
import path from "node:path";

const ROOT = "D:/Entertaiment/Anime";
const OUTPUT = path.resolve("lib/anime.ts");
const CATEGORIES = [
  { dir: "OnGoing", status: "ongoing" },
  { dir: "Batch", status: "batch" },
  { dir: "TV", status: "batch" },
  { dir: "Movie", status: "movie" },
];
const VIDEO_EXT = new Set([".mkv", ".mp4", ".avi", ".webm", ".mov", ".m4v"]);
const ARCHIVE_EXT = new Set([".rar", ".zip", ".7z"]);

const paletteSeeds = [
  ["#ff5a3c", "#4b0d16", "#ff8a5c"],
  ["#5bd7ff", "#082036", "#8ee9ff"],
  ["#a78bfa", "#1b0f3d", "#c8b6ff"],
  ["#ffca6b", "#2b1a05", "#ffe4a3"],
  ["#ff3d8a", "#1a0a2b", "#ff77ae"],
  ["#7dd3fc", "#0b2535", "#bae6fd"],
  ["#7cf5d0", "#04231d", "#b0ffe9"],
  ["#ffb86b", "#1e1206", "#ffd9a8"],
];

const pad = (value) => String(value).padStart(2, "0");

const cleanTitle = (raw) =>
  raw
    .replace(/\.(rar|zip|7z)$/i, "")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/[_.]+/g, " ")
    .replace(/\((?:720p|1080p|480p|360p|bd|web dl|webrip)\)/gi, " ")
    .replace(/\b(?:otakudesu(?:\s*io)?|kusonime|animebatch\s*id|nimestream|dmn|ks)\b/gi, " ")
    .replace(
      /\b(?:bdrip|bluray|bd|web dl|webrip|tvrip|hevc|x265|x264|aac|1080p|720p|480p|360p|uncen)\b/gi,
      " ",
    )
    .replace(/v2\b/gi, " ")
    .replace(/\bend\b/gi, (match, offset, string) =>
      offset + match.length >= string.trimEnd().length ? " " : match,
    )
    .replace(/\b(?:mkv|mp4)\b/gi, " ")
    .replace(/\s+/g, " ")
    .replace(/\s*-\s*$/, "")
    .trim();

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 70) || "anime";

const fileUrl = (absolute) => {
  const normalized = absolute.replace(/\\/g, "/");
  const [drive, ...segments] = normalized.split("/");
  return `file:///${drive}/${segments.map(encodeURIComponent).join("/")}`;
};

const formatSize = (bytes) => {
  if (bytes >= 1024 ** 3) return `${(bytes / 1024 ** 3).toFixed(1)} GB`;
  if (bytes >= 1024 ** 2) return `${Math.round(bytes / 1024 ** 2)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
};

const isoDate = (date) => new Date(date).toISOString().slice(0, 10);

const walk = async (dir) => {
  const result = [];
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return result;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      result.push(...(await walk(full)));
    } else if (entry.isFile()) {
      result.push(full);
    }
  }
  return result;
};

const episodeNumber = (fileName) => {
  const base = path
    .basename(fileName)
    .replace(/\.[^.]+$/, "")
    .replace(/\b(?:1080|720|480|360)p\b/gi, " ")
    .replace(/\b(?:s\d+|season\s*\d+|part\s*\d+)\b/gi, " ")
    .replace(/\b(?:bd|web-?dl|webrip|hevc|x265|x264|aac|uncen|end)\b/gi, " ");
  const patterns = [
    /--\s*(\d{1,4})/,
    /(?:episode|ep|e)[\s._-]*(\d{1,4})/i,
    /[-–]\s*(\d{1,4})(?:\s|\[|$)/,
    /(?:^|[\s._-])(\d{1,4})(?=[\s._-]|$)/,
  ];
  for (const pattern of patterns) {
    const match = base.match(pattern);
    if (match) {
      const value = Number(match[1]);
      if (value > 0) return value;
    }
  }
  return null;
};

const qualityOf = (fileName, folder) => {
  const haystack = `${path.basename(fileName)} ${folder}`;
  const match = haystack.match(/\b(1080|720|480|360)p\b/i);
  const ext = path.extname(fileName).slice(1).toUpperCase();
  return [match ? `${match[1]}p` : null, ext || null].filter(Boolean).join(" · ") || "—";
};

const tokens = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((token) => token && !["the", "a", "no", "wa", "ga", "wo", "to"].includes(token));

const editDistance = (a, b) => {
  const rows = Array.from({ length: a.length + 1 }, (_, index) => [index]);
  for (let column = 1; column <= b.length; column += 1) rows[0][column] = column;
  for (let row = 1; row <= a.length; row += 1) {
    for (let column = 1; column <= b.length; column += 1) {
      rows[row][column] = Math.min(
        rows[row - 1][column] + 1,
        rows[row][column - 1] + 1,
        rows[row - 1][column - 1] + (a[row - 1] === b[column - 1] ? 0 : 1),
      );
    }
  }
  return rows[a.length][b.length];
};

const tokenMatches = (a, b) =>
  a === b || (a.length >= 5 && b.length >= 5 && editDistance(a, b) <= 1);

const titleMatches = (query, titles) => {
  const queryNorm = query.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const queryTokens = new Set(tokens(query));
  if (queryTokens.size === 0) return false;
  for (const candidate of titles) {
    if (!candidate) continue;
    const candidateNorm = candidate.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (candidateNorm.length >= 6 && (queryNorm.includes(candidateNorm) || candidateNorm.includes(queryNorm))) {
      return true;
    }
    const candidateTokens = new Set(tokens(candidate));
    if (candidateTokens.size === 0) continue;
    let intersection = 0;
    for (const token of queryTokens) {
      if ([...candidateTokens].some((other) => tokenMatches(token, other))) intersection += 1;
    }
    const queryCoverage = intersection / queryTokens.size;
    const candidateCoverage = intersection / candidateTokens.size;
    if (queryCoverage >= 0.7 || candidateCoverage >= 0.85) return true;
  }
  return false;
};

const searchVariants = (title, status) => {
  const variants = new Set();
  const add = (value) => {
    const trimmed = value.replace(/\s+/g, " ").trim();
    if (trimmed.length > 1) variants.add(trimmed);
  };

  add(title);
  add(title.replace(/^#\s*/, ""));
  const simplified = title
    .replace(/\bpart\s+\d+\b/gi, " ")
    .replace(/\bova\b/gi, " ")
    .replace(/\bmovie\b/gi, " ");
  add(simplified);
  add(simplified.replace(/[^a-z0-9\s]/gi, " "));
  if (status === "movie") add(title.replace(/\bmovie\b/gi, " "));
  return [...variants];
};

const stripHtml = (value) =>
  (value ?? "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();

const fetchMetadata = async (queries) => {
  const results = new Map();
  const fields =
    "title{romaji english native} genres startDate{year} averageScore episodes duration format season studios(isMain:true){nodes{name}} description";

  let requestCount = 0;
  for (let index = 0; index < queries.length; index += 1) {
    const { title, status } = queries[index];
    for (const query of searchVariants(title, status)) {
      const body = JSON.stringify({
        query: `query { Media(search:${JSON.stringify(query)}, type:ANIME, sort:SEARCH_MATCH){${fields}} }`,
      });

      let payload = null;
      for (let attempt = 0; attempt < 5; attempt += 1) {
        let response;
        try {
          response = await fetch("https://graphql.anilist.co", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body,
          });
        } catch {
          console.warn(`AniList tidak bisa dihubungi; "${query}" memakai data disk.`);
          break;
        }
        if (response.ok) {
          payload = await response.json();
          break;
        }
        if (response.status === 404) break;
        if (response.status === 429) {
          await new Promise((resolve) => setTimeout(resolve, 10000 * (attempt + 1)));
          continue;
        }
        console.warn(`AniList ${response.status} untuk "${query}"`);
        break;
      }

      const media = payload?.data?.Media;
      if (media) {
        const titles = [media.title?.romaji, media.title?.english, media.title?.native].filter(Boolean);
        if (titleMatches(query, titles)) {
          results.set(title, media);
          break;
        }
      }

      requestCount += 1;
      await new Promise((resolve) => setTimeout(resolve, 2100));
    }

    process.stdout.write(`\rmetadata ${index + 1}/${queries.length} (${requestCount} kueri)`);
  }
  process.stdout.write("\n");
  return results;
};

const main = async () => {
  const records = [];
  const seen = new Set();

  for (const { dir, status } of CATEGORIES) {
    const baseDir = path.join(ROOT, dir);
    let entries;
    try {
      entries = await fs.readdir(baseDir, { withFileTypes: true });
    } catch (error) {
      console.error(`Tidak bisa membaca ${baseDir}: ${error.message}`);
      continue;
    }

    const folders = entries.filter((entry) => entry.isDirectory());
    const folderKeys = new Set(folders.map((entry) => cleanTitle(entry.name).toLowerCase()));

    for (const entry of entries) {
      const full = path.join(baseDir, entry.name);
      const isDir = entry.isDirectory();
      if (!isDir) {
        const ext = path.extname(entry.name).toLowerCase();
        if (!ARCHIVE_EXT.has(ext)) continue;
        if (folderKeys.has(cleanTitle(entry.name).toLowerCase())) continue;
      }

      const folderTitle = cleanTitle(entry.name);
      let files = [];
      if (isDir) files = await walk(full);

      const videos = files.filter((file) => VIDEO_EXT.has(path.extname(file).toLowerCase()));
      const archives = files.filter((file) => ARCHIVE_EXT.has(path.extname(file).toLowerCase()));
      const stats = await Promise.all(
        [...videos, ...(isDir ? [] : [full]), ...archives].map(async (file) => ({
          file,
          stat: await fs.stat(file).catch(() => null),
        })),
      );
      const statFor = new Map(stats.filter((item) => item.stat).map((item) => [item.file, item.stat]));

      const orderedVideos = videos
        .map((file) => ({ file, number: episodeNumber(file), stat: statFor.get(file) }))
        .sort((a, b) => {
          if (a.number !== null && b.number !== null && a.number !== b.number) {
            return a.number - b.number;
          }
          if (a.number !== null && b.number === null) return -1;
          if (a.number === null && b.number !== null) return 1;
          return a.file.localeCompare(b.file);
        });

      const dates = [
        ...stats.map((item) => item.stat?.mtime).filter(Boolean),
        (await fs.stat(full)).mtime,
      ];

      const episodes = orderedVideos.map((video, index) => ({
        number: index + 1,
        title: `Episode ${pad(index + 1)}`,
        duration: qualityOf(video.file, full),
        releasedAt: isoDate(video.stat?.mtime ?? dates[0]),
      }));

      const downloads = [];
      if (!isDir) {
        const size = statFor.get(full)?.size ?? 0;
        downloads.push({
          quality: "RAR",
          format: "RAR",
          size: formatSize(size),
          label: "Arsip batch",
          note: entry.name,
          url: fileUrl(full),
        });
      } else if (orderedVideos.length > 0) {
        const groups = new Map();
        for (const video of orderedVideos) {
          const match = `${path.basename(video.file)} ${full}`.match(/\b(1080|720|480|360)p\b/i);
          const quality = match ? `${match[1]}p` : "Lokal";
          const format = path.extname(video.file).slice(1).toUpperCase() || "VIDEO";
          const key = `${quality}-${format}`;
          const group = groups.get(key) ?? { quality, format, size: 0, count: 0 };
          group.size += video.stat?.size ?? 0;
          group.count += 1;
          groups.set(key, group);
        }
        for (const group of groups.values()) {
          downloads.push({
            quality: group.quality,
            format: group.format,
            size: formatSize(group.size),
            label: group.count > 1 ? `Batch ${group.count} episode` : "Berkas film",
            note: `${group.count} berkas · ${dir}`,
            url: fileUrl(full),
          });
        }
      } else if (archives.length > 0) {
        const size = archives.reduce((total, file) => total + (statFor.get(file)?.size ?? 0), 0);
        downloads.push({
          quality: "RAR",
          format: "RAR",
          size: formatSize(size),
          label: "Arsip batch",
          note: archives.map((file) => path.basename(file)).join(", "),
          url: fileUrl(archives[0]),
        });
      }

      if (episodes.length === 0) {
        episodes.push({
          number: 1,
          title: "Arsip batch (.rar)",
          duration: "Arsip RAR",
          releasedAt: isoDate(dates[0]),
        });
      }

      const addedAt = new Date(Math.max(...dates.map((date) => date.getTime())));
      const statusKey = `${status}-${folderTitle.toLowerCase()}`;
      if (seen.has(statusKey)) continue;
      seen.add(statusKey);

      records.push({
        folder: entry.name,
        dir,
        status,
        title: folderTitle,
        files: videos.length,
        size: [...stats].reduce((total, item) => total + (item.stat?.size ?? 0), 0),
        episodes,
        downloads,
        addedAt,
        videoDates: orderedVideos.map((video) => video.stat?.mtime).filter(Boolean),
        dateRange: [
          orderedVideos[0]?.stat?.mtime,
          orderedVideos[orderedVideos.length - 1]?.stat?.mtime,
        ].filter(Boolean),
      });
    }
  }

  console.log(`Menemukan ${records.length} judul. Mengambil metadata AniList...`);
  const metadata = await fetchMetadata(
    records.map((record) => ({ title: record.title, status: record.status })),
  );

  const usedSlugs = new Set();
  const items = records.map((record) => {
    const media = metadata.get(record.title);
    const romaji = media?.title?.romaji?.trim();
    const native = media?.title?.native?.trim();
    const english = media?.title?.english?.trim();
    const title = romaji || english || record.title;
    const formatMap = {
      TV: "TV Series",
      TV_SHORT: "TV Short",
      MOVIE: "Movie",
      OVA: "OVA",
      ONA: "ONA",
      SPECIAL: "Special",
      MUSIC: "Music",
    };
    const baseFormat = formatMap[media?.format] ?? (record.status === "movie" ? "Movie" : "TV Series");
    const episodeCount = record.episodes.length;
    const format =
      baseFormat === "Movie"
        ? `Movie · ${episodeCount > 1 ? `${episodeCount} berkas` : "1 film"}`
        : `${baseFormat} · ${episodeCount} Episode`;

    const synopsis = stripHtml(media?.description);
    const genreList = media?.genres?.length ? media.genres : ["Anime"];
    const year = media?.startDate?.year ?? Number(record.addedAt.getFullYear());
    const rating = media?.averageScore ? Math.round(media.averageScore) / 10 : 0;
    const studio = media?.studios?.nodes?.[0]?.name ?? "Koleksi lokal";
    const season = media?.season
      ? `${media.season.charAt(0)}${media.season.slice(1).toLowerCase()} ${media.startDate?.year ?? ""}`.trim()
      : `Koleksi lokal · ${record.dir}`;
    const firstSentence = synopsis.split(/(?<=\.)\s/)[0] ?? "";
    const tagline = media
      ? firstSentence.length > 120
        ? `${firstSentence.slice(0, 117).trimEnd()}…`
        : firstSentence || `${baseFormat} dari koleksi lokal.`
      : `${baseFormat} · ${record.files > 0 ? `${record.files} berkas video` : "arsip .rar"} di folder ${record.dir}.`;
    const fallbackSynopsis = `"${record.title}" tersedia di koleksi lokal folder ${record.dir} (${record.folder}). ${
      record.files > 0
        ? `Terdapat ${record.files} berkas video yang bisa ditelusuri lewat daftar episode di bawah.`
        : "Koleksi ini masih berupa arsip .rar, jadi berkas video belum bisa diputar langsung dari katalog."
    }`;

    let slug = slugify(title);
    let suffix = 2;
    while (usedSlugs.has(slug)) {
      slug = `${slugify(title)}-${suffix}`;
      suffix += 1;
    }
    usedSlugs.add(slug);

    const [from, to, glow] = paletteSeeds[
      [...record.title].reduce((total, char) => total + char.charCodeAt(0), 0) % paletteSeeds.length
    ];

    const downloads = record.downloads.length
      ? record.downloads
      : [
          {
            quality: "Lokal",
            format: "FILE",
            size: formatSize(record.size),
            label: "Koleksi lokal",
            note: record.folder,
            url: fileUrl(path.join(ROOT, record.dir, record.folder)),
          },
        ];

    const episodes =
      record.status === "movie" && episodeCount > 1
        ? record.episodes.map((episode, index) => ({
            ...episode,
            title: index === 0 ? "Film utama" : `Berkas tambahan ${pad(index)}`,
          }))
        : record.episodes;

    return {
      slug,
      kind: "anime",
      title,
      subtitle: native || english || record.title,
      glyph: (native || romaji || record.title).trim().charAt(0).toUpperCase(),
      tagline,
      synopsis: synopsis || fallbackSynopsis,
      genres: genreList,
      year,
      rating,
      status: record.status,
      creator: studio,
      creatorLabel: "Studio",
      format,
      season,
      episodes,
      downloads,
      palette: { from, to, glow },
      addedAt: record.addedAt.toISOString(),
    };
  });

  const file = `/**
 * Katalog anime YORU — dibuat otomatis oleh scripts/generate-anime-data.mjs
 * dari koleksi lokal D:/Entertaiment/Anime.
 *
 * Sumber kategori:
 *   OnGoing -> ongoing · Batch & TV -> batch · Movie -> movie
 *
 * Jangan sunting manual; jalankan ulang generator setelah isi folder berubah.
 */

import type { MediaItem } from "./data";

export const anime: MediaItem[] = ${JSON.stringify(items, null, 2)};
`;

  await fs.writeFile(OUTPUT, file, "utf8");
  const matched = records.filter((record) => metadata.has(record.title)).length;
  console.log(`Selesai: ${items.length} judul, ${matched} cocok dengan AniList, -> ${OUTPUT}`);
  console.log(
    "Tanpa metadata AniList:",
    records
      .filter((record) => !metadata.has(record.title))
      .map((record) => `${record.title} [${record.dir}]`)
      .join(", "),
  );
};

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

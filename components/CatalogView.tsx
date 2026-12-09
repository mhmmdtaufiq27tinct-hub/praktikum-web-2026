import Link from "next/link";
import Filters from "@/components/Filters";
import MediaCard from "@/components/MediaCard";
import Reveal from "@/components/Reveal";
import { genres as allGenres, years as allYears, type Kind, type Status } from "@/lib/data";
import { kindMeta, searchMedia, statusLabel, type SortKey } from "@/lib/media";

type Params = Record<string, string | string[] | undefined>;

const read = (params: Params, key: string) => {
  const value = params[key];
  return Array.isArray(value) ? value[0] : value;
};

const asStatus = (value?: string): Status | undefined =>
  value === "ongoing" || value === "batch" || value === "complete" || value === "movie"
    ? value
    : undefined;

const asSort = (value?: string): SortKey =>
  value === "rating" || value === "judul" ? value : "terbaru";

export default function CatalogView({
  kind,
  searchParams,
}: {
  kind: Kind;
  searchParams: Params;
}) {
  const q = read(searchParams, "q") ?? "";
  const genre = read(searchParams, "genre") ?? "";
  const status = asStatus(read(searchParams, "status"));
  const rawYear = Number(read(searchParams, "tahun"));
  const year = Number.isFinite(rawYear) && rawYear > 0 ? rawYear : undefined;
  const sort = asSort(read(searchParams, "urut"));

  const meta = kindMeta[kind];
  const items = searchMedia({ kind, q, genre, status, year, sort });
  const statusOptions =
    kind === "anime"
      ? [
          { value: "ongoing", label: "Ongoing" },
          { value: "batch", label: "Batch" },
          { value: "movie", label: "Movie" },
        ]
      : [
          { value: "ongoing", label: "Ongoing" },
          { value: "complete", label: "Tamat" },
        ];

  const statusChips =
    kind === "anime"
      ? [
          { label: "Semua", href: meta.route, active: !status },
          { label: "Ongoing", href: `${meta.route}?status=ongoing`, active: status === "ongoing" },
          { label: "Batch", href: `${meta.route}?status=batch`, active: status === "batch" },
          { label: "Movie", href: `${meta.route}?status=movie`, active: status === "movie" },
        ]
      : [];

  return (
    <main>
      <section className="page-hero" data-glyph={meta.glyph}>
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">/</span>
            <span>{meta.label}</span>
          </nav>
          <h1 className="page-title">
            {meta.label}
            <em>.</em>
          </h1>
          <p className="page-lead">{meta.blurb}</p>

          <div className="page-stats">
            <div className="page-stat">
              <b>{items.length}</b>
              <span>Judul</span>
            </div>
            <div className="page-stat">
              <b>{items.reduce((total, item) => total + item.episodes.length, 0)}</b>
              <span>{meta.entryLabel} tersedia</span>
            </div>
            <div className="page-stat">
              <b>
                {items.reduce((total, item) => total + item.downloads.length, 0)}
              </b>
              <span>Berkas unduhan</span>
            </div>
          </div>
        </div>
      </section>

      <div className="shell" style={{ paddingBottom: 80 }}>
        <Filters
          genres={allGenres}
          years={allYears}
          statusOptions={statusOptions}
        />

        <div className="result-bar">
          <p className="result-count">
            Menampilkan <b>{items.length}</b> judul
            {status ? (
              <>
                {" "}
                · status <b>{statusLabel(status)}</b>
              </>
            ) : null}
            {genre ? (
              <>
                {" "}
                · genre <b>{genre}</b>
              </>
            ) : null}
            {q ? (
              <>
                {" "}
                · &ldquo;<b>{q}</b>&rdquo;
              </>
            ) : null}
          </p>
          {statusChips.length > 0 && (
            <div className="chip-row">
              {statusChips.map((chip) => (
                <Link
                  key={chip.label}
                  href={chip.href}
                  className="chip"
                  data-active={chip.active}
                >
                  {chip.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 ? (
          <Reveal>
            <div className="cards-grid">
              {items.map((item) => (
                <MediaCard
                  key={item.slug}
                  item={item}
                  variant={kind === "game" ? "wide" : "poster"}
                />
              ))}
            </div>
          </Reveal>
        ) : (
          <div className="empty">
            <span className="glyph" aria-hidden="true">
              {meta.glyph}
            </span>
            <h3>Tidak ada yang cocok</h3>
            <p>
              Coba kata kunci lain, longgarkan filter, atau jelajahi seluruh katalog
              dari awal.
            </p>
            <Link href={meta.route} className="btn btn-ghost btn-sm">
              Reset pencarian
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

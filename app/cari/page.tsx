import type { Metadata } from "next";
import Link from "next/link";
import Filters from "@/components/Filters";
import MediaCard from "@/components/MediaCard";
import Reveal from "@/components/Reveal";
import { genres, years, type Kind, type Status } from "@/lib/data";
import { kindMeta, searchMedia, type SortKey } from "@/lib/media";

export const metadata: Metadata = {
  title: "Pencarian",
  description: "Cari anime, game, dan light novel di seluruh katalog YORU.",
};

type Params = Record<string, string | string[] | undefined>;
const read = (params: Params, key: string) => {
  const value = params[key];
  return Array.isArray(value) ? value[0] : value;
};

const kinds: Kind[] = ["anime", "game", "lightnovel"];
const asKind = (value?: string): Kind | undefined =>
  kinds.includes(value as Kind) ? (value as Kind) : undefined;
const asStatus = (value?: string): Status | undefined =>
  value === "ongoing" || value === "batch" || value === "complete" || value === "movie"
    ? value
    : undefined;
const asSort = (value?: string): SortKey =>
  value === "rating" || value === "judul" ? value : "terbaru";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const params = await searchParams;
  const q = read(params, "q") ?? "";
  const kind = asKind(read(params, "tipe"));
  const genre = read(params, "genre") ?? "";
  const status = asStatus(read(params, "status"));
  const rawYear = Number(read(params, "tahun"));
  const year = Number.isFinite(rawYear) && rawYear > 0 ? rawYear : undefined;
  const sort = asSort(read(params, "urut"));

  const results = searchMedia({ kind, q, genre, status, year, sort });
  const groups = kinds
    .map((groupKind) => ({
      kind: groupKind,
      items: results.filter((item) => item.kind === groupKind),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <main>
      <section className="search-hero">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">/</span>
            <span>Pencarian</span>
          </nav>
          <h1 className="page-title">
            Cari<em>.</em>
          </h1>
          <p className="page-lead">
            Satu kolom untuk seluruh katalog — anime, game, dan light novel. Filter
            berdasarkan genre, status, atau tahun rilis.
          </p>

          <form className="search-big" action="/cari" role="search" style={{ marginTop: 28 }}>
            <span className="icon" aria-hidden="true">
              ⌕
            </span>
            <label className="sr-only" htmlFor="q">
              Kata kunci pencarian
            </label>
            <input
              id="q"
              name="q"
              defaultValue={q}
              placeholder="Ketik judul, genre, atau studio…"
              autoComplete="off"
            />
            <button type="submit">Cari</button>
          </form>

          <div className="search-suggest">
            <span>Populer:</span>
            {["Batch", "Ongoing", "Fantasy", "Sci-Fi", "Action", "Story Rich"].map(
              (term) => (
                <Link key={term} className="chip" href={`/cari?q=${encodeURIComponent(term)}`}>
                  {term}
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      <div className="shell" style={{ paddingBottom: 80 }}>
        <Filters
          genres={genres}
          years={years}
          showKind
          statusOptions={[
            { value: "ongoing", label: "Ongoing" },
            { value: "batch", label: "Batch" },
            { value: "complete", label: "Tamat" },
            { value: "movie", label: "Movie" },
          ]}
        />

        <div className="result-bar">
          <p className="result-count">
            <b>{results.length}</b> hasil
            {q ? (
              <>
                {" "}
                untuk &ldquo;<b>{q}</b>&rdquo;
              </>
            ) : null}
            {kind ? (
              <>
                {" "}
                di <b>{kindMeta[kind].label}</b>
              </>
            ) : null}
          </p>
          <Link href="/cari" className="chip">
            Mulai ulang
          </Link>
        </div>

        {groups.length > 0 ? (
          groups.map((group, index) => (
            <Reveal key={group.kind} delay={index * 60}>
              <section className="search-group" aria-labelledby={`group-${group.kind}`}>
                <div className="search-group-head">
                  <h2 id={`group-${group.kind}`}>{kindMeta[group.kind].label}</h2>
                  <span className="result-count">{group.items.length} judul</span>
                </div>
                <div className="cards-grid">
                  {group.items.map((item) => (
                    <MediaCard
                      key={item.slug}
                      item={item}
                      variant={group.kind === "game" ? "wide" : "poster"}
                    />
                  ))}
                </div>
              </section>
            </Reveal>
          ))
        ) : (
          <div className="empty">
            <span className="glyph" aria-hidden="true">
              無
            </span>
            <h3>Tidak ada hasil</h3>
            <p>
              Coba kata kunci yang lebih pendek, atau hapus beberapa filter. Katalog
              kami masih terus bertambah.
            </p>
            <Link href="/cari" className="btn btn-ghost btn-sm">
              Hapus semua filter
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

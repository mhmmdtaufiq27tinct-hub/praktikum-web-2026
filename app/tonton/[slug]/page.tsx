import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Player from "@/components/Player";
import { DEMO_STREAM, media } from "@/lib/data";
import { formatDate, getBySlug, kindMeta, statusLabels } from "@/lib/media";

type PageParams = { slug: string };

export function generateStaticParams() {
  return media.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getBySlug(slug);
  return { title: item ? `Tonton ${item.title}` : "Pemutar" };
}

export default async function WatchPage({
  params,
  searchParams,
}: {
  params: Promise<PageParams>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const item = getBySlug(slug);
  if (!item) notFound();

  const meta = kindMeta[item.kind];
  const rawEp = Array.isArray(query.ep) ? query.ep[0] : query.ep;
  const requested = Number(rawEp);
  const current =
    item.episodes.find((entry) => entry.number === requested) ??
    item.episodes[0];
  const currentIndex = item.episodes.findIndex(
    (entry) => entry.number === current.number,
  );
  const prev = item.episodes[currentIndex - 1];
  const next = item.episodes[currentIndex + 1];

  const style = {
    "--from": item.palette.from,
    "--to": item.palette.to,
    "--glow": item.palette.glow,
  } as React.CSSProperties;

  return (
    <main>
      <div className="shell watch" style={style}>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Beranda</Link>
          <span className="sep">/</span>
          <Link href={meta.route}>{meta.label}</Link>
          <span className="sep">/</span>
          <Link href={`/judul/${item.slug}`}>{item.title}</Link>
          <span className="sep">/</span>
          <span>
            {meta.entryLabel} {current.number}
          </span>
        </nav>

        <div className="watch-grid" style={{ marginTop: 18 }}>
          <div>
            <Player
              src={DEMO_STREAM}
              label={`${item.title} — ${meta.entryLabel} ${current.number}`}
              epLabel={`${meta.entryLabel.toUpperCase()} ${String(current.number).padStart(2, "0")}`}
            />

            <h1 className="watch-title">{item.title}</h1>
            <p className="watch-sub">
              <span>
                {meta.entryLabel} {String(current.number).padStart(2, "0")}
              </span>
              <span>{current.title}</span>
              <span>{formatDate(current.releasedAt)}</span>
              <span>{current.duration}</span>
              <span>{statusLabels[item.status]}</span>
            </p>
            <p className="watch-desc">{item.synopsis}</p>

            <div className="watch-nav" style={{ marginTop: 22 }}>
              {prev ? (
                <Link
                  href={`/tonton/${item.slug}?ep=${prev.number}`}
                  className="btn btn-ghost"
                >
                  ← {meta.entryLabel} {prev.number}
                </Link>
              ) : (
                <span className="btn btn-ghost" aria-disabled="true" style={{ opacity: 0.4 }}>
                  ← Awal
                </span>
              )}
              {next ? (
                <Link
                  href={`/tonton/${item.slug}?ep=${next.number}`}
                  className="btn btn-ghost"
                >
                  {meta.entryLabel} {next.number} →
                </Link>
              ) : (
                <span className="btn btn-ghost" aria-disabled="true" style={{ opacity: 0.4 }}>
                  Terakhir →
                </span>
              )}
              <Link href={`/judul/${item.slug}#unduh`} className="btn btn-primary">
                Unduh {meta.entryLabel.toLowerCase()} ini ↓
              </Link>
            </div>
          </div>

          <aside className="watch-aside">
            <div className="panel">
              <h3>
                Daftar {meta.entryLabel} · {item.episodes.length}
              </h3>
              <div className="playlist">
                {item.episodes.map((entry) => (
                  <Link
                    key={entry.number}
                    href={`/tonton/${item.slug}?ep=${entry.number}`}
                    className="entry-row"
                    data-current={entry.number === current.number}
                    scroll={false}
                  >
                    <span className="entry-num">
                      {String(entry.number).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="entry-title">{entry.title}</p>
                      <p className="entry-sub">{entry.duration}</p>
                    </div>
                    <span className="entry-play" aria-hidden="true">
                      {entry.number === current.number ? "◉" : "▶"}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="panel">
              <h3>Unduhan cepat</h3>
              <div className="mini-comm">
                {item.downloads.slice(0, 3).map((option, index) => (
                  <a
                    key={`${option.quality}-${index}`}
                    href={option.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>
                      {option.quality} · {option.label}
                    </span>
                    <span aria-hidden="true">↓</span>
                  </a>
                ))}
                <Link
                  href={`/judul/${item.slug}#unduh`}
                  style={{ justifyContent: "center", color: "var(--accent)" }}
                >
                  Semua unduhan
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DetailTabs from "@/components/DetailTabs";
import MediaCard from "@/components/MediaCard";
import Reveal from "@/components/Reveal";
import { communities, media, type MediaItem } from "@/lib/data";
import {
  formatDate,
  getBySlug,
  kindMeta,
  related,
  statusLabels,
} from "@/lib/media";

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
  if (!item) return { title: "Judul tidak ditemukan" };
  return {
    title: item.title,
    description: item.tagline,
  };
}

const creatorKey = (item: MediaItem) => item.creatorLabel;

export default async function DetailPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  const item = getBySlug(slug);
  if (!item) notFound();

  const meta = kindMeta[item.kind];
  const recommended = related(item, 4);
  const latest = item.episodes[item.episodes.length - 1];
  const style = {
    "--from": item.palette.from,
    "--to": item.palette.to,
    "--glow": item.palette.glow,
  } as React.CSSProperties;

  return (
    <main>
      <section className="detail-hero" style={style}>
        <div className="detail-backdrop" aria-hidden="true">
          <span className="glyph">{item.glyph}</span>
        </div>

        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">/</span>
            <Link href={meta.route}>{meta.label}</Link>
            <span className="sep">/</span>
            <span>{item.title}</span>
          </nav>

          <div className="detail-grid" style={{ marginTop: 26 }}>
            <div className="detail-poster" aria-hidden="true">
              <span className="glyph">{item.glyph}</span>
              <div className="stamp">
                <span>YORU // {item.year}</span>
                <span>{item.glyph}</span>
              </div>
            </div>

            <div>
              <p className="eyebrow">
                <span className="dot" />
                {statusLabels[item.status]} · {item.season}
              </p>
              <h1 className="detail-title">{item.title}</h1>
              <p className="detail-jp">{item.subtitle}</p>

              <div className="detail-meta">
                <span className="meta-pill gold">
                  {item.rating > 0 ? `★ ${item.rating.toFixed(1)}` : "★ —"}
                </span>
                <span className="meta-pill">{item.format}</span>
                <span className="meta-pill">{item.genres[0]}</span>
                <span className="meta-pill">{item.creator}</span>
              </div>

              <p
                style={{
                  maxWidth: "62ch",
                  color: "#c9cad2",
                  marginTop: 20,
                  fontSize: 14.5,
                }}
              >
                {item.tagline}
              </p>

              <div className="detail-actions">
                <Link href={`/tonton/${item.slug}`} className="btn btn-primary">
                  ▶ {meta.verb} sekarang
                </Link>
                <Link href="#unduh" className="btn btn-ghost">
                  Unduh berkas <span className="arrow">↓</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="shell">
        <div className="detail-body">
          <div>
            <h2 className="detail-section-title">Sinopsis</h2>
            <div className="prose-block">
              <p>{item.synopsis}</p>
            </div>

            <div className="tag-row">
              {item.genres.map((genre) => (
                <Link
                  key={genre}
                  className="tag"
                  href={`/cari?genre=${encodeURIComponent(genre)}`}
                >
                  {genre}
                </Link>
              ))}
              <span className="tag">Sub Indo</span>
              <span className="tag">{statusLabels[item.status]}</span>
            </div>

            <DetailTabs
              streamLabel={meta.entryLabel}
              streamCount={item.episodes.length}
              downloadCount={item.downloads.length}
              stream={
                <div className="entry-list">
                  {item.episodes.map((entry) => (
                    <Link
                      key={entry.number}
                      href={`/tonton/${item.slug}?ep=${entry.number}`}
                      className="entry-row"
                    >
                      <span className="entry-num">
                        {String(entry.number).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="entry-title">{entry.title}</p>
                        <p className="entry-sub">
                          {formatDate(entry.releasedAt)} · {entry.duration}
                        </p>
                      </div>
                      <span className="entry-play">
                        ▶ <span>{meta.verb}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              }
              download={
                <div>
                  <p
                    style={{
                      margin: "0 0 16px",
                      fontSize: 12.5,
                      color: "var(--muted)",
                    }}
                  >
                    Berkas di bawah berasal dari koleksi lokal D:/Entertaiment/Anime.
                    Ukuran dan format mengikuti berkas asli di disk; tautan file://
                    hanya bisa dibuka langsung dari perangkat ini.
                  </p>
                  <div className="dl-grid">
                    {item.downloads.map((option, index) => (
                      <div
                        className="dl-card"
                        key={`${option.quality}-${option.label}-${index}`}
                      >
                        <div className="dl-top">
                          <span className="dl-quality">{option.quality}</span>
                          <span className="dl-format">{option.format}</span>
                        </div>
                        <div>
                          <p className="dl-label">{option.label}</p>
                          {option.note && <p className="dl-note">{option.note}</p>}
                        </div>
                        <div className="dl-foot">
                          <span className="dl-size">{option.size}</span>
                          <a
                            className="dl-btn"
                            href={option.url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Unduh ↓
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              }
            />
          </div>

          <aside className="side-panel">
            <div className="panel">
              <h3>Informasi</h3>
              <dl className="info-list">
                <div>
                  <dt>Tipe</dt>
                  <dd>{meta.label}</dd>
                </div>
                <div>
                  <dt>{creatorKey(item)}</dt>
                  <dd>{item.creator}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{statusLabels[item.status]}</dd>
                </div>
                <div>
                  <dt>Musim</dt>
                  <dd>{item.season}</dd>
                </div>
                <div>
                  <dt>Total</dt>
                  <dd>
                    {item.episodes.length} {meta.entryLabel}
                  </dd>
                </div>
                <div>
                  <dt>Episode terakhir</dt>
                  <dd>{formatDate(latest.releasedAt)}</dd>
                </div>
                <div>
                  <dt>Rating</dt>
                  <dd>{item.rating > 0 ? `★ ${item.rating.toFixed(1)} / 10` : "Belum tersedia"}</dd>
                </div>
              </dl>
            </div>

            <div className="panel">
              <h3>Diskusikan</h3>
              <div className="mini-comm">
                {communities.slice(0, 3).map((community) => (
                  <a
                    key={community.name}
                    href={community.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{community.name}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section className="section" aria-labelledby="related-title">
          <div className="section-head">
            <div>
              <p className="eyebrow">
                <span className="dot" /> Lanjut menonton
              </p>
              <h2 id="related-title" style={{ fontSize: "clamp(34px, 4vw, 56px)" }}>
                Mungkin <em>kau suka.</em>
              </h2>
            </div>
            <Link href={meta.route} className="section-link">
              Semua {meta.label} ↗
            </Link>
          </div>
          <div className="cards-grid">
            {recommended.map((entry) => (
              <Reveal key={entry.slug}>
                <MediaCard item={entry} />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

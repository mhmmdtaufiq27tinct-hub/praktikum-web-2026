import Link from "next/link";
import type { MediaItem } from "@/lib/data";
import { formatDate, kindMeta, statusLabels } from "@/lib/media";

type Props = {
  item: MediaItem;
  slides: MediaItem[];
};

export default function Hero({ item, slides }: Props) {
  const meta = kindMeta[item.kind];
  const latest = item.episodes[item.episodes.length - 1];
  const style = {
    "--from": item.palette.from,
    "--to": item.palette.to,
    "--glow": item.palette.glow,
  } as React.CSSProperties;

  return (
    <section className="hero" style={style} aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true">
        <span className="hero-orb" />
        <span className="hero-glyph">{item.glyph}</span>
        <span className="hero-scan" />
        <span className="hero-vignette" />
      </div>
      <span className="hero-rail" aria-hidden="true">
        FEATURED · {item.season} · YORU ORIGINAL
      </span>

      <div className="shell">
        <div className="hero-content">
          <div>
            <p className="eyebrow">
              <span className="dot" />
              {statusLabels[item.status]} · {item.season} · {item.episodes.length}{" "}
              {meta.entryLabel}
            </p>

            <h1 className="hero-title" id="hero-title">
              {item.title}
            </h1>
            <p className="hero-jp">
              {item.subtitle} · {item.genres.join(" / ")}
            </p>
            <p className="hero-tagline">{item.tagline}</p>

            <div className="hero-meta">
              <span className="score">★ {item.rating.toFixed(1)} / 10</span>
              <span className="sep" />
              <span>{item.creator}</span>
              <span className="sep" />
              <span>{item.format}</span>
              <span className="sep" />
              <span>Sub Indo</span>
            </div>

            <div className="hero-actions">
              <Link href={`/tonton/${item.slug}`} className="btn btn-primary">
                ▶ {meta.verb} sekarang
              </Link>
              <Link href={`/judul/${item.slug}`} className="btn btn-ghost">
                Detail &amp; unduh <span className="arrow">↗</span>
              </Link>
            </div>
          </div>

          <aside className="hero-side" aria-label="Episode terbaru">
            <div className="hero-side-label">
              <span>Rilis terakhir</span>
              <b>
                {meta.entryLabel} {latest.number}
              </b>
            </div>
            {item.episodes.slice(-3).reverse().map((entry) => (
              <Link
                key={entry.number}
                href={`/tonton/${item.slug}?ep=${entry.number}`}
                className="hero-ep"
              >
                <span className="num">{String(entry.number).padStart(2, "0")}</span>
                <span className="name">{entry.title}</span>
                <span className="play" aria-hidden="true">
                  ▶
                </span>
              </Link>
            ))}
            <div className="hero-side-label" style={{ borderBottom: 0, paddingTop: 10 }}>
              <span>{formatDate(latest.releasedAt)}</span>
              <span>{latest.duration}</span>
            </div>
          </aside>
        </div>

        <div className="hero-strip">
          <div className="hero-slides">
            {slides.map((slide) => (
              <Link
                key={slide.slug}
                href={`/judul/${slide.slug}`}
                className="hero-slide"
                data-active={slide.slug === item.slug}
                style={
                  {
                    "--from": slide.palette.from,
                    "--to": slide.palette.to,
                  } as React.CSSProperties
                }
              >
                <i aria-hidden="true" />
                {slide.title}
              </Link>
            ))}
          </div>
          <span className="scroll-hint">Gulir untuk menjelajah</span>
        </div>
      </div>
    </section>
  );
}

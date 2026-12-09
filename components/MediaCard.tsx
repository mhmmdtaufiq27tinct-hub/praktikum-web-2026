import Link from "next/link";
import type { MediaItem } from "@/lib/data";
import { kindMeta, statusLabels } from "@/lib/media";

type Props = {
  item: MediaItem;
  variant?: "poster" | "wide";
};

export default function MediaCard({ item, variant = "poster" }: Props) {
  const meta = kindMeta[item.kind];
  const style = {
    "--from": item.palette.from,
    "--to": item.palette.to,
    "--glow": item.palette.glow,
  } as React.CSSProperties;

  return (
    <article className={`card ${variant === "wide" ? "card--wide" : ""}`} style={style}>
      <div className="card-poster">
        <span className="poster-glyph" aria-hidden="true">
          {item.glyph}
        </span>
        <span className="poster-frame" aria-hidden="true" />
        <span className="card-badge" data-status={item.status}>
          {statusLabels[item.status]}
        </span>
        <span className="card-score">
          {item.rating > 0 ? `★ ${item.rating.toFixed(1)}` : "★ —"}
        </span>
        <div className="poster-bottom">
          <span>
            <b>{meta.label}</b>
            {item.year}
          </span>
          <span>
            {item.episodes.length} {meta.entryLabel}
          </span>
        </div>
        <Link
          href={`/judul/${item.slug}`}
          className="card-poster-link"
          aria-label={`Lihat detail ${item.title}`}
        />
        <Link
          href={`/tonton/${item.slug}?ep=1`}
          className="card-play"
          aria-label={`${meta.verb} ${item.title}`}
        >
          ▶
        </Link>
      </div>

      <div className="card-body">
        <span className="card-kind">
          <i aria-hidden="true" />
          {meta.label} · {item.year}
        </span>
        <h3 className="card-title">
          <Link href={`/judul/${item.slug}`}>{item.title}</Link>
        </h3>
        <p className="card-meta">
          {item.creator} · {item.genres[0]}
        </p>
      </div>
    </article>
  );
}

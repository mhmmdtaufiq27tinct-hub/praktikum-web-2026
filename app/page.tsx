import Link from "next/link";
import Hero from "@/components/Hero";
import MediaCard from "@/components/MediaCard";
import Reveal from "@/components/Reveal";
import { communities, media } from "@/lib/data";
import {
  animeByStatus,
  featured,
  kindMeta,
  latestByKind,
  relativeDay,
  statusLabels,
  trending,
} from "@/lib/media";

export default function Home() {
  const featuredItems = featured();
  const heroItem = featuredItems[0];
  const ongoing = animeByStatus("ongoing").slice(0, 4);
  const batch = animeByStatus("batch").slice(0, 4);
  const movies = animeByStatus("movie").slice(0, 4);
  const games = latestByKind("game").slice(0, 4);
  const novels = latestByKind("lightnovel").slice(0, 4);
  const ranks = trending().slice(0, 6);
  const newest = [...media]
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    .slice(0, 8);

  return (
    <main id="atas">
      <Hero item={heroItem} slides={featuredItems} />

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...newest, ...newest].map((item, index) => (
            <span key={`${item.slug}-${index}`}>
              <b>◆</b>
              {kindMeta[item.kind].label} — {item.title}
              <b>/</b>
              {statusLabels[item.status]}
              <b>/</b>
              {relativeDay(item.addedAt)}
            </span>
          ))}
        </div>
      </div>

      {/* ── Anime: batch & ongoing ───────────────────────────── */}
      <section className="section" aria-labelledby="baru-title">
        <div className="shell">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">
                  <span className="dot" /> Baru ditambahkan · pekan ini
                </p>
                <h2 id="baru-title">
                  Malam ini,
                  <br />
                  <em>tonton yang baru.</em>
                </h2>
              </div>
              <p className="section-aside">
                Katalog diambil dari koleksi lokal. Anime punya tiga rak: serial yang
                masih tayang, batch yang sudah lengkap, dan movie.
              </p>
            </div>
          </Reveal>

          <div className="split-sections">
            <Reveal>
              <div className="subhead">
                <h3>
                  <span className="status-dot" /> Anime ongoing
                </h3>
                <Link href="/anime?status=ongoing">Lihat semua ↗</Link>
              </div>
              <div className="rail">
                {ongoing.map((item) => (
                  <MediaCard key={item.slug} item={item} />
                ))}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="subhead">
                <h3>
                  <span className="status-dot batch" /> Anime batch
                </h3>
                <Link href="/anime?status=batch">Lihat semua ↗</Link>
              </div>
              <div className="rail">
                {batch.map((item) => (
                  <MediaCard key={item.slug} item={item} />
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="subhead" style={{ marginTop: 48 }}>
              <h3>
                <span className="status-dot movie" /> Anime movie
              </h3>
              <Link href="/anime?status=movie">Lihat semua ↗</Link>
            </div>
            <div className="rail">
              {movies.map((item) => (
                <MediaCard key={item.slug} item={item} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Game ─────────────────────────────────────────────── */}
      <section className="section" aria-labelledby="game-title">
        <div className="shell">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">
                  <span className="dot" /> Game · build terbaru
                </p>
                <h2 id="game-title">
                  Masuk ke dunia
                  <br />
                  <em>yang bisa kau mainkan.</em>
                </h2>
              </div>
              <Link href="/game" className="section-link">
                Semua game <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </Reveal>

          <div className="rail rail--wide">
            {games.map((item) => (
              <MediaCard key={item.slug} item={item} variant="wide" />
            ))}
          </div>

          <div className="tag-row" style={{ marginTop: 26 }}>
            {["Action RPG", "Adventure", "Strategy", "Souls-like", "Story Rich"].map(
              (genre) => (
                <Link key={genre} className="tag" href={`/cari?genre=${encodeURIComponent(genre)}`}>
                  {genre}
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ── Light novel ──────────────────────────────────────── */}
      <section className="section" aria-labelledby="novel-title">
        <div className="shell">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">
                  <span className="dot" /> Light novel · rilis terbaru
                </p>
                <h2 id="novel-title">
                  Cerita yang
                  <br />
                  <em>tidak cukup satu episode.</em>
                </h2>
              </div>
              <Link href="/lightnovel" className="section-link">
                Semua novel <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </Reveal>

          <Reveal>
            <div className="novel-list">
              {novels.map((item) => (
                <article key={item.slug} className="novel-row">
                  <span
                    className="novel-cover"
                    style={
                      {
                        "--from": item.palette.from,
                        "--to": item.palette.to,
                        "--glow": item.palette.glow,
                      } as React.CSSProperties
                    }
                    aria-hidden="true"
                  >
                    {item.glyph}
                  </span>
                  <div>
                    <h3 className="novel-title">
                      <Link href={`/judul/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <div className="novel-meta">
                      <span>{item.creator}</span>
                      <span>★ {item.rating.toFixed(1)}</span>
                      <span>
                        {item.episodes.length} {kindMeta[item.kind].entryLabel}
                      </span>
                      <span>{statusLabels[item.status]}</span>
                    </div>
                  </div>
                  <Link
                    href={`/judul/${item.slug}`}
                    className="novel-arrow"
                    aria-label={`Buka ${item.title}`}
                  >
                    ↗
                  </Link>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Tangga populer ───────────────────────────────────── */}
      <section className="section" aria-labelledby="rank-title">
        <div className="shell">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">
                  <span className="dot" /> Paling banyak dibuka
                </p>
                <h2 id="rank-title">
                  Tangga <em>malam ini.</em>
                </h2>
              </div>
              <p className="section-aside">
                Diperbarui dari jumlah tontonan dan unduhan tujuh hari terakhir.
              </p>
            </div>
          </Reveal>

          <div className="rank-grid">
            {ranks.map((item, index) => (
              <Reveal key={item.slug} delay={index * 60}>
                <Link href={`/judul/${item.slug}`} className="rank-row">
                  <span className="rank-num">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="rank-title">{item.title}</h3>
                    <p className="rank-sub">
                      {kindMeta[item.kind].label} · {item.genres[0]} · {item.year}
                    </p>
                  </div>
                  <span className="rank-score">★ {item.rating.toFixed(1)}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Komunitas ────────────────────────────────────────── */}
      <section className="section" aria-labelledby="community-title">
        <div className="shell">
          <Reveal>
            <div className="community-band">
              <p className="eyebrow">
                <span className="dot" /> Komunitas
              </p>
              <h2 id="community-title">
                Nonton sendiri boleh.
                <br />
                <em>Ngobrolnya jangan.</em>
              </h2>
              <p className="lead">
                Malam rilis terasa lebih panjang kalau ada yang menemani. Gabung ke
                kanal kami untuk jadwal tayang, rekomendasi, dan diskusi tanpa
                spoiler.
              </p>
              <div className="band-actions">
                <Link href="/komunitas" className="btn btn-primary">
                  Semua kanal komunitas <span className="arrow">↗</span>
                </Link>
                <a
                  href="https://discord.gg/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  Discord <span className="arrow">↗</span>
                </a>
              </div>
              <div className="band-rows">
                {communities.slice(0, 4).map((community) => (
                  <a
                    key={community.name}
                    href={community.href}
                    target="_blank"
                    rel="noreferrer"
                    className="band-row"
                  >
                    <span className="glyph" aria-hidden="true">
                      {community.glyph}
                    </span>
                    <span>
                      <b>{community.name}</b>
                      <br />
                      {community.stat}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

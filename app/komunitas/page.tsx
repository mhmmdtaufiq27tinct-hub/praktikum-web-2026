import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { communities } from "@/lib/data";

export const metadata: Metadata = {
  title: "Komunitas",
  description:
    "Gabung Discord, grup WhatsApp, Telegram, dan kanal sosial YORU untuk jadwal rilis, diskusi, dan nonton bareng.",
};

const rules = [
  {
    title: "Tanpa spoiler tanpa peringatan",
    body: "Gunakan tag spoiler dan sebutkan judul serta episode. Yang belum menonton berhak menikmati kejutan.",
  },
  {
    title: "Saling menjaga nada bicara",
    body: "Boleh berdebat soal ending, jangan menyerang orangnya. Moderator akan menengahi tanpa drama.",
  },
  {
    title: "Tautan hanya dari pengurus",
    body: "Demi keamanan, tautan unduhan dan mirror hanya dibagikan lewat kanal resmi yang tercantum di halaman ini.",
  },
  {
    title: "Tanpa promosi dan judi",
    body: "Promosi kanal lain, jualan akun, atau tautan judi akan langsung dihapus tanpa pemberitahuan.",
  },
  {
    title: "Beri tahu, jangan sebar",
    body: "Menemukan tautan rusak atau berkas bermasalah? Laporkan ke pengurus, jangan disebar ke seluruh grup.",
  },
  {
    title: "Batas usia dan konten sensitif",
    body: "Judul dengan konten dewasa dibahas di kanal khusus yang diberi label. Hormati batas usia anggota lain.",
  },
];

const faqs = [
  {
    q: "Apakah semua video dan berkas di sini resmi?",
    a: "Tidak. YORU adalah proyek praktikum. Seluruh judul, episode, dan berkas di katalog adalah konten demo, dan pemutar video memakai film contoh domain publik.",
  },
  {
    q: "Bagaimana cara meminta judul baru?",
    a: "Kirim permintaan di kanal #request pada Discord atau grup WhatsApp. Sertakan judul, tahun, dan tipe (anime, game, atau light novel).",
  },
  {
    q: "Kenapa unduhan terbagi beberapa resolusi?",
    a: "Agar bisa disesuaikan dengan perangkat dan kuota. Batch biasanya tersedia dalam 1080p, 720p, dan 480p; light novel tersedia dalam PDF dan EPUB.",
  },
  {
    q: "Apakah ada jadwal nonton bareng?",
    a: "Ada. Jadwal muncul di #watch-party setiap akhir pekan. Voice room dibuka 15 menit sebelum pemutaran dan tautan ditempel di kanal tersebut.",
  },
];

export default function CommunityPage() {
  return (
    <main>
      <section className="page-hero" data-glyph="仲">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">/</span>
            <span>Komunitas</span>
          </nav>
          <h1 className="page-title">
            Komunitas<em>.</em>
          </h1>
          <p className="page-lead">
            Malam rilis lebih ramai kalau ditonton bersama. Pilih kanal yang paling
            nyaman — semuanya dikelola pengurus yang sama, dengan aturan yang sama.
          </p>
          <div className="page-stats">
            {communities.map((community) => (
              <div className="page-stat" key={community.name}>
                <b>{community.stat.split(" ")[0]}</b>
                <span>{community.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="kanal-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">
                <span className="dot" /> Kanal resmi
              </p>
              <h2 id="kanal-title">
                Pilih <em>tempatmu.</em>
              </h2>
            </div>
            <p className="section-aside">
              Semua tautan membuka tab baru. Jangan pernah memasukkan kata sandi ke
              tautan yang bukan berasal dari pengurus.
            </p>
          </div>

          <div className="comm-grid">
            {communities.map((community, index) => (
              <Reveal key={community.name} delay={index * 80}>
                <article
                  className="comm-card"
                  style={{ "--comm-accent": community.accent } as React.CSSProperties}
                >
                  <div className="comm-top">
                    <span className="comm-glyph" aria-hidden="true">
                      {community.glyph}
                    </span>
                    <span className="comm-stat">{community.stat}</span>
                  </div>
                  <h2>{community.name}</h2>
                  <span className="comm-handle">{community.handle}</span>
                  <p>{community.description}</p>
                  <a
                    href={community.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    {community.cta} <span className="arrow">↗</span>
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="aturan" aria-labelledby="aturan-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">
                <span className="dot" /> Aturan bersama
              </p>
              <h2 id="aturan-title">
                Supaya <em>tetap nyaman.</em>
              </h2>
            </div>
            <p className="section-aside">
              Enam aturan sederhana. Melanggarnya berulang kali berarti kehilangan
              akses tanpa peringatan tambahan.
            </p>
          </div>

          <div className="rules">
            {rules.map((rule, index) => (
              <div className="rule" key={rule.title}>
                <b>{String(index + 1).padStart(2, "0")}</b>
                <div>
                  <h3>{rule.title}</h3>
                  <p>{rule.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">
                <span className="dot" /> Pertanyaan umum
              </p>
              <h2 id="faq-title">
                Sebelum <em>bertanya.</em>
              </h2>
            </div>
            <Link href="/cari" className="section-link">
              Mulai mencari judul ↗
            </Link>
          </div>

          <div className="faq">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.q}>
                <summary>
                  <span>{faq.q}</span>
                  <span className="faq-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cta-title">
        <div className="shell">
          <div className="community-band">
            <p className="eyebrow">
              <span className="dot" /> Mulai dari satu halo
            </p>
            <h2 id="cta-title">
              Pintunya terbuka.
              <br />
              <em>Masuk kapan saja.</em>
            </h2>
            <p className="lead">
              Kamu tidak perlu langsung banyak bicara. Duduk, tonton satu episode,
              lalu tinggalkan rekomendasi di kanal #rekomendasi. Kami suka orang yang
              membawa cerita baru.
            </p>
            <div className="band-actions">
              <a
                href="https://discord.gg/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Gabung Discord <span className="arrow">↗</span>
              </a>
              <a
                href="https://chat.whatsapp.com/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                Grup WhatsApp <span className="arrow">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

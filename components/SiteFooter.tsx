import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="logo" aria-label="YORU — beranda">
              <span className="logo-mark" aria-hidden="true">
                夜
              </span>
              <span className="logo-word">
                YORU<em>.</em>
              </span>
            </Link>
            <p>
              Portal sinematik untuk anime, game, dan light novel. Dibangun sebagai
              proyek praktikum Next.js — katalog dan seluruh tautan medianya adalah
              konten demo.
            </p>
          </div>

          <div className="footer-col">
            <h4>Jelajahi</h4>
            <Link href="/anime">Anime</Link>
            <Link href="/anime?status=batch">Anime batch</Link>
            <Link href="/anime?status=ongoing">Anime ongoing</Link>
            <Link href="/game">Game</Link>
            <Link href="/lightnovel">Light novel</Link>
          </div>

          <div className="footer-col">
            <h4>Komunitas</h4>
            <Link href="/komunitas">Semua kanal</Link>
            <a href="https://discord.gg/" target="_blank" rel="noreferrer">
              Discord
            </a>
            <a href="https://chat.whatsapp.com/" target="_blank" rel="noreferrer">
              Grup WhatsApp
            </a>
            <a href="https://t.me/" target="_blank" rel="noreferrer">
              Telegram
            </a>
          </div>

          <div className="footer-col">
            <h4>Informasi</h4>
            <Link href="/cari">Pencarian</Link>
            <Link href="/komunitas#aturan">Aturan komunitas</Link>
            <Link href="/komunitas#faq">FAQ</Link>
            <a href="mailto:halo@yoru.example">Kontak</a>
          </div>
        </div>

        <p className="footer-word" aria-hidden="true">
          YORU
        </p>

        <div className="footer-bottom">
          <span>© 2026 YORU · Proyek praktikum pemrograman web</span>
          <span>Konten demo · tidak menyimpan berkas berhak cipta</span>
          <a href="#atas">Kembali ke atas ↑</a>
        </div>
      </div>
    </footer>
  );
}

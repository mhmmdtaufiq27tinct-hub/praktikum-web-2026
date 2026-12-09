"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Beranda", note: "01" },
  { href: "/anime", label: "Anime", note: "02" },
  { href: "/game", label: "Game", note: "03" },
  { href: "/lightnovel", label: "Light Novel", note: "04" },
  { href: "/komunitas", label: "Komunitas", note: "05" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [term, setTerm] = useState("");
  const [prevPath, setPrevPath] = useState(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = term.trim();
    setSearchOpen(false);
    router.push(query ? `/cari?q=${encodeURIComponent(query)}` : "/cari");
  };

  return (
    <>
      <header
        className={`topbar ${scrolled ? "is-scrolled" : ""} ${menuOpen || searchOpen ? "is-open" : ""}`}
      >
        <div className="shell topbar-inner">
          <Link href="/" className="logo" aria-label="YORU — beranda">
            <span className="logo-mark" aria-hidden="true">
              夜
            </span>
            <span className="logo-word">
              YORU<em>.</em>
            </span>
            <span className="logo-sub">STREAM CLUB</span>
          </Link>

          <nav className="nav-links" aria-label="Navigasi utama">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-active={isActive(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Cari judul"
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen((open) => !open);
                setMenuOpen(false);
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
                <path d="m11 11 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            <Link href="/komunitas" className="btn btn-primary btn-sm">
              Gabung <span className="arrow">↗</span>
            </Link>
            <button
              type="button"
              className="mobile-toggle"
              aria-label="Buka menu"
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen((open) => !open);
                setSearchOpen(false);
              }}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="search-pop">
            <div className="shell">
              <form onSubmit={submitSearch} role="search">
                <input
                  ref={inputRef}
                  name="q"
                  value={term}
                  onChange={(event) => setTerm(event.target.value)}
                  placeholder="Cari anime, game, light novel…"
                  aria-label="Kata kunci pencarian"
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Cari
                </button>
              </form>
              <p className="search-hint mono">
                Tekan Enter · contoh: &ldquo;kagerou&rdquo;, &ldquo;fantasy&rdquo;, &ldquo;batch&rdquo;
              </p>
            </div>
          </div>
        )}
      </header>

      {menuOpen && (
        <nav className="mobile-menu" aria-label="Navigasi seluler">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label} <span>{link.note}</span>
            </Link>
          ))}
          <Link href="/cari">
            Cari judul <span>07</span>
          </Link>
        </nav>
      )}
    </>
  );
}

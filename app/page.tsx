const profile = {
  name: "Nama Kamu",
  role: "Pelajar · Web Developer Pemula",
  bio: "Saya suka belajar teknologi dan membuat hal-hal sederhana yang bermanfaat. Di sini saya berbagi cerita, proses belajar, dan proyek yang sedang saya kerjakan.",
  // Ganti dengan nomor WhatsApp internasional tanpa tanda + atau spasi, contoh: 6281234567890
  whatsapp: "6281234567890",
  // Ganti dengan username Instagram kamu.
  instagram: "usernamekamu",
};

const projects = [
  {
    number: "01",
    title: "Website Portofolio",
    description: "Halaman sederhana untuk memperkenalkan diri dan mengumpulkan karya dalam satu tempat.",
    tags: ["HTML", "CSS", "JavaScript"],
    mark: "P",
    color: "peach",
  },
  {
    number: "02",
    title: "Catatan Belajar",
    description: "Aplikasi mini untuk menyimpan catatan dan hal-hal baru yang saya pelajari setiap hari.",
    tags: ["React", "UI Design"],
    mark: "N",
    color: "blue",
  },
  {
    number: "03",
    title: "Eksperimen Kreatif",
    description: "Kumpulan eksperimen kecil untuk mencoba ide, warna, dan komponen web baru.",
    tags: ["Eksplorasi", "Web"],
    mark: "✳",
    color: "yellow",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#beranda" aria-label="Beranda">
          <span className="brand-mark">n.</span>
          <span>ruang<span className="brand-light">karya</span></span>
        </a>
        <nav className="main-nav" aria-label="Navigasi utama">
          <a href="#tentang">Tentang</a>
          <a href="#proyek">Proyek</a>
          <a href="#kontak">Kontak</a>
        </nav>
        <a className="header-cta" href="#kontak">Mari terhubung <span>↗</span></a>
      </header>

      <section className="hero section-wrap" id="beranda">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> HALO, SELAMAT DATANG DI RUANG SAYA</p>
          <h1>Belajar, membuat,<br />dan <span>bertumbuh.</span></h1>
          <p className="hero-description">Catatan kecil tentang perjalanan saya di dunia digital—mulai dari ide, proses belajar, sampai karya yang berhasil dibuat.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#proyek">Lihat karya saya <span>↓</span></a>
            <a className="text-link" href="#tentang">Kenalan lebih dekat <span>↗</span></a>
          </div>
          <div className="hero-note"><span className="note-star">✳</span><span>Dibuat dengan rasa ingin tahu<br />dan banyak kopi ☕</span></div>
        </div>
        <div className="hero-art" aria-label="Ilustrasi kartu profil">
          <div className="art-sun" />
          <div className="art-label label-top">SEDANG BERTUMBUH <span>↗</span></div>
          <div className="portrait-card">
            <div className="portrait-top"><span>CATATAN HARI INI</span><span>✳</span></div>
            <div className="portrait-illustration"><span className="orbit orbit-one"/><span className="orbit orbit-two"/><span className="face"><i/><b/><em/></span><span className="sparkle sparkle-one">✳</span><span className="sparkle sparkle-two">✦</span></div>
            <div className="portrait-bottom"><span>TERUS BEREKSPERIMEN</span><span>01 / 26</span></div>
          </div>
          <div className="art-label label-bottom">IDE → PROSES → KARYA</div>
          <span className="art-doodle">✳</span>
        </div>
      </section>

      <div className="ticker" aria-label="Tentang situs ini"><div>RUANG UNTUK IDE <span>✳</span> PROSES BELAJAR <span>✳</span> KARYA KECIL YANG BERARTI <span>✳</span> RUANG UNTUK IDE <span>✳</span> PROSES BELAJAR <span>✳</span></div></div>

      <section className="about section-wrap" id="tentang">
        <div className="section-heading"><p className="eyebrow">01 / TENTANG SAYA</p><span className="heading-aside">SEDIKIT CERITA, BANYAK KEMUNGKINAN</span></div>
        <div className="about-grid">
          <div><h2>Hai, saya <span>{profile.name}.</span></h2><p className="about-lead">{profile.bio}</p></div>
          <div className="bio-card"><div className="bio-avatar">{profile.name.charAt(0).toUpperCase()}</div><div><p className="bio-name">{profile.name}</p><p className="bio-role">{profile.role}</p></div><span className="bio-spark">✳</span></div>
        </div>
        <div className="values-row"><div><span>01</span><p><b>Penasaran</b><br />Selalu ingin tahu cara kerja sesuatu.</p></div><div><span>02</span><p><b>Berproses</b><br />Belajar sedikit demi sedikit setiap hari.</p></div><div><span>03</span><p><b>Berbagi</b><br />Menyimpan cerita agar bisa jadi inspirasi.</p></div></div>
      </section>

      <section className="projects-section" id="proyek"><div className="section-wrap projects-inner">
        <div className="section-heading"><p className="eyebrow">02 / YANG SEDANG SAYA BUAT</p><span className="heading-aside">KARYA ADALAH PROSES</span></div>
        <div className="projects-title"><h2>Proyek pilihan<span>.</span></h2><p>Beberapa ide yang sudah saya ubah<br />menjadi sesuatu yang bisa dilihat.</p></div>
        <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.number}>
          <div className={`project-art ${project.color}`}><span className="project-number">{project.number} / 03</span><span className="project-mark">{project.mark}</span><span className="project-arrow">↗</span></div>
          <div className="project-info"><div><h3>{project.title}</h3><p>{project.description}</p></div><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
        </article>)}</div>
        <p className="project-footnote"><span>✳</span> Masih banyak ruang untuk karya berikutnya. Mungkin proyek selanjutnya adalah milikmu?</p>
      </div></section>

      <section className="contact section-wrap" id="kontak"><div className="contact-card"><div className="contact-copy"><p className="eyebrow">03 / PUNYA IDE ATAU SAPAAN?</p><h2>Yuk, ngobrol<br />sebentar<span>.</span></h2><p>Saya senang bertemu orang baru, bertukar ide, atau sekadar ngobrol soal hal-hal kreatif.</p><div className="contact-links"><a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer"><span className="contact-icon">◉</span> WhatsApp <span className="link-arrow">↗</span></a><a href={`https://instagram.com/${profile.instagram}`} target="_blank" rel="noreferrer"><span className="contact-icon">◎</span> Instagram <span className="link-arrow">↗</span></a></div></div><div className="contact-art"><span className="contact-sun">✳</span><div className="bubble bubble-one">Punya ide?</div><div className="bubble bubble-two">Hai! 👋</div><div className="contact-orbit"><span>✦</span></div><p>INTERNET TERASA KECIL<br />KALAU KITA SALING MENYAPA</p></div></div></section>

      <footer className="site-footer"><a className="brand" href="#beranda"><span className="brand-mark">n.</span><span>ruang<span className="brand-light">karya</span></span></a><p>Dibuat dengan rasa ingin tahu <span>✳</span> © 2026 {profile.name}</p><a href="#beranda">Kembali ke atas ↑</a></footer>
    </main>
  );
}

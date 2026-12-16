import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logoutAction } from "../../../actions/auth";

type Session = { name?: string; nim?: string | null; email?: string; role?: string };

export default async function DashboardProfilePage() {
  const rawSession = (await cookies()).get("praktikum_session")?.value;
  if (!rawSession) redirect("/login");
  let user: Session;
  try { user = JSON.parse(rawSession) as Session; }
  catch { redirect("/login"); }

  const details = [
    ["Nama Lengkap", user.name || "—"],
    ["NIM", user.nim || "Belum diisi"],
    ["Email", user.email || "—"],
    ["Hak Akses", user.role || "Mahasiswa"],
  ];
  return (
    <main className="profile-page">
      <header className="site-header profile-header"><a className="brand" href="/"><span className="brand-mark">n.</span><span>ruang<span className="brand-light">karya</span></span></a><nav className="main-nav"><a href="/">Beranda</a><a href="/dashboard/profile" aria-current="page">Profil</a></nav><form action={logoutAction}><button className="header-cta profile-logout" type="submit">Keluar <span>↗</span></button></form></header>
      <section className="profile-content">
        <p className="eyebrow"><span className="status-dot" /> RUANG PRIBADI</p>
        <h1>Profil <em>mahasiswa.</em></h1>
        <p className="profile-lead">Informasi akun yang terhubung dengan sesi praktikum kamu.</p>
        <article className="profile-card"><div className="profile-card-top"><div className="profile-avatar">{(user.name || "M").charAt(0).toUpperCase()}</div><div><p className="eyebrow">AKUN TERDAFTAR</p><h2>{user.name || "Pengguna"}</h2></div><span className="profile-badge">Aktif</span></div><dl>{details.map(([label, value]) => <div className="profile-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><a className="text-link profile-back" href="/">← Kembali ke beranda</a></article>
      </section>
    </main>
  );
}

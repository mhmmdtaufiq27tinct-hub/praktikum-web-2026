"use client";

import { useActionState } from "react";
import { registerAction } from "../../actions/auth";

export default function RegisterPage() {
  const [state, action, pending] = useActionState(registerAction, undefined);
  return (
    <main className="auth-page">
      <section className="auth-card">
        <a className="brand" href="/"><span className="brand-mark">n.</span><span>ruang<span className="brand-light">karya</span></span></a>
        <p className="eyebrow auth-eyebrow">MULAI PERJALANANMU</p>
        <h1>Buat akun<span>.</span></h1>
        <p className="auth-intro">Bergabung untuk menyimpan profil dan karya belajarmu.</p>
        <form action={action} className="auth-form">
          <label>Nama lengkap<input name="name" autoComplete="name" required placeholder="Nama sesuai identitas" /></label>
          <label>NIM <span className="optional-label">(opsional)</span><input name="nim" inputMode="numeric" defaultValue="2406074" placeholder="Nomor Induk Mahasiswa" /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required placeholder="nama@email.com" /></label>
          <label>Password<input name="password" type="password" autoComplete="new-password" minLength={6} required placeholder="Minimal 6 karakter" /></label>
          {state?.error && <p className="auth-error" role="alert">{state.error}</p>}
          <button className="button button-dark auth-submit" disabled={pending}>{pending ? "Membuat akun…" : "Daftar"}<span>→</span></button>
        </form>
        <p className="auth-switch">Sudah punya akun? <a href="/login">Masuk di sini</a></p>
      </section>
      <aside className="auth-aside"><span className="auth-aside-spark">✳</span><p>RUANG UNTUK IDE<br />DAN KARYA KECIL</p><div className="auth-aside-circle">n.</div></aside>
    </main>
  );
}

"use client";

import { useActionState } from "react";
import { loginAction } from "../../actions/auth";

export default function LoginPage() {
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <main className="auth-page">
      <section className="auth-card">
        <a className="brand" href="/"><span className="brand-mark">n.</span><span>ruang<span className="brand-light">karya</span></span></a>
        <p className="eyebrow auth-eyebrow">SENANG MELIHATMU KEMBALI</p>
        <h1>Masuk<span>.</span></h1>
        <p className="auth-intro">Masuk untuk melihat profil dan melanjutkan perjalanan belajarmu.</p>
        <form action={action} className="auth-form">
          <label>Email<input name="email" type="email" autoComplete="email" required placeholder="nama@email.com" /></label>
          <label>Password<input name="password" type="password" autoComplete="current-password" required placeholder="Masukkan password" /></label>
          {state?.error && <p className="auth-error" role="alert">{state.error}</p>}
          <button className="button button-dark auth-submit" disabled={pending}>{pending ? "Memeriksa…" : "Masuk"}<span>→</span></button>
        </form>
        <p className="auth-switch">Belum punya akun? <a href="/register">Daftar di sini</a></p>
      </section>
      <aside className="auth-aside"><span className="auth-aside-spark">✳</span><p>IDE · PROSES · KARYA</p><div className="auth-aside-circle">n.</div></aside>
    </main>
  );
}

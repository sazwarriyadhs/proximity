"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!API_URL) {
        throw new Error("Konfigurasi API belum tersedia.");
      }

      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof result.message === "string"
            ? result.message
            : "Email atau kata sandi tidak benar."
        );
      }

      window.location.assign("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Tidak dapat menghubungi server."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <SiteHeader />

      <main className="login-page">
        <div className="login-shell">
          <section className="login-intro">
            <span className="login-eyebrow">
              <span className="login-status-dot" />
              PROXIMITY MARKETING NETWORK
            </span>

            <h1>
              Kelola jaringan.
              <br />
              <span>Bangun kedekatan.</span>
            </h1>

            <p>
              Satu platform terintegrasi untuk mengelola organisasi,
              cabang usaha, jaringan WiFi, dan aktivitas pemasaran
              berbasis lokasi.
            </p>

            <div className="login-benefits">
              <div>
                <span>01</span>
                <strong>Multi-Branch Management</strong>
              </div>
              <div>
                <span>02</span>
                <strong>WiFi Marketing Intelligence</strong>
              </div>
              <div>
                <span>03</span>
                <strong>Centralized Organization</strong>
              </div>
            </div>

            <div className="login-intro-footer">
              <span className="login-status-dot" />
              SECURE ORGANIZATION ACCESS
            </div>
          </section>

          <section className="login-card">
            <div className="login-card-brand">
              <Image
                src="/branding/proximity-wifi-logo-horizontal.png"
                alt="PROXIMITY WIFI"
                width={220}
                height={64}
                priority
              />
            </div>

            <div className="login-card-heading">
              <span>WELCOME BACK</span>
              <h2>Masuk ke Akun Anda</h2>
              <p>
                Gunakan akun terdaftar untuk mengakses ruang kerja
                organisasi Anda.
              </p>
            </div>

            <form className="login-form-fields" onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="login-email">Alamat Email</label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="nama@email.com"
                  required
                />
              </div>

              <div className="login-field">
                <div className="login-password-label">
                  <label htmlFor="login-password">Kata Sandi</label>
                  <Link href="/lupa-password">Lupa kata sandi?</Link>
                </div>

                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Masukkan kata sandi"
                  minLength={1}
                  maxLength={128}
                  required
                />
              </div>

              {error && (
                <p className="registration-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" disabled={loading}>
                {loading ? "MEMPROSES..." : "MASUK KE DASHBOARD"}
                <span aria-hidden="true">→</span>
              </button>
            </form>

            <div className="login-register">
              <span>Belum memiliki akun?</span>
              <Link href="/daftar">Daftar sekarang</Link>
            </div>

            <div className="login-security">
              <span>●</span>
              Akses akun dilindungi autentikasi.
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

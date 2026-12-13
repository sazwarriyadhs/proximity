"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function RegistrationForm() {
  const [form, setForm] = useState({
    fullName: "",
    organizationName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function updateField(name: string, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!API_URL) {
      setMessage("Konfigurasi layanan API belum tersedia.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Pendaftaran belum berhasil. Silakan coba kembali."
        );
      }

      setSuccess(true);
      setMessage(
        result.message ||
        "Pendaftaran diterima. Silakan periksa email untuk verifikasi."
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Tidak dapat menghubungi server. Silakan coba kembali."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <SiteHeader />

      <main className="account-page">
        <section className="account-card">
          <span className="eyebrow">AKSES PROXIMITY WIFI</span>

          <div className="account-symbol">
            <Image
              src="/branding/proximity-wifi-logo-square.png"
              alt="PROXIMITY WIFI"
              width={88}
              height={88}
              priority
            />
          </div>

          <h1>Buat Akun PROXIMITY WIFI</h1>
          <p>
            Daftarkan bisnis Anda dan mulai gunakan platform proximity
            marketing untuk menjangkau pelanggan.
          </p>

          {success ? (
            <div className="account-notice" role="status">
              <strong>Pendaftaran berhasil diterima</strong>
              <span>{message}</span>
              <span>
                Periksa Inbox atau Spam email Anda. Klik tautan verifikasi
                untuk mengaktifkan akun.
              </span>
            </div>
          ) : (
            <form className="registration-form" onSubmit={handleSubmit}>
              <label htmlFor="fullName">Nama lengkap</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Nama lengkap Anda"
                minLength={2}
                maxLength={180}
                required
                value={form.fullName}
                onChange={(event) =>
                  updateField("fullName", event.target.value)
                }
              />

              <label htmlFor="organizationName">Nama bisnis / organisasi</label>
              <input
                id="organizationName"
                name="organizationName"
                type="text"
                placeholder="Nama bisnis atau organisasi"
                minLength={2}
                maxLength={180}
                required
                value={form.organizationName}
                onChange={(event) =>
                  updateField("organizationName", event.target.value)
                }
              />

              <label htmlFor="email">Alamat email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="nama@email.com"
                maxLength={255}
                required
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
              />

              <label htmlFor="phone">Nomor telepon / WhatsApp</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="08xxxxxxxxxx"
                minLength={8}
                maxLength={30}
                pattern="[+]?[0-9 ().-]{8,30}"
                required
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
              />

              <label htmlFor="password">Kata sandi</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="Minimal 12 karakter"
                minLength={12}
                maxLength={128}
                required
                value={form.password}
                onChange={(event) =>
                  updateField("password", event.target.value)
                }
              />

              <p className="registration-hint">
                Gunakan minimal 12 karakter, dengan huruf besar, huruf kecil,
                dan angka.
              </p>

              {message && (
                <div className="registration-error" role="alert">
                  {message}
                </div>
              )}

              <button type="submit" disabled={loading}>
                {loading ? "Memproses pendaftaran..." : "Daftar Sekarang"}
              </button>
            </form>
          )}

          <div className="account-links">
            <Link href="/masuk">Sudah memiliki akun? Masuk</Link>
            <Link href="/">Kembali ke beranda</Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

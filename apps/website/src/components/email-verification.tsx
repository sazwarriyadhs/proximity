"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function EmailVerification() {
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"ready" | "success" | "error">("ready");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setToken(params.get("token") || "");
  }, []);

  async function handleVerification() {
    if (!token) {
      setStatus("error");
      setMessage("Token verifikasi tidak ditemukan pada tautan.");
      return;
    }

    if (!API_URL) {
      setStatus("error");
      setMessage("Konfigurasi layanan API belum tersedia.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/auth/verify-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof result.message === "string"
            ? result.message
            : "Verifikasi email gagal. Silakan periksa tautan Anda."
        );
      }

      setStatus("success");
      setMessage(
        result.message || "Email berhasil diverifikasi."
      );
      setToken("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Tidak dapat menghubungi server."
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

          <h1>Verifikasi Alamat Email</h1>

          {status === "success" ? (
            <div className="account-notice verification-success" role="status">
              <strong>Verifikasi berhasil!</strong>
              <span>{message}</span>
              <span>
                Organisasi Anda telah dibuat dan menunggu aktivasi oleh
                administrator PROXIMITY WIFI.
              </span>
            </div>
          ) : (
            <>
              <p>
                Konfirmasikan alamat email Anda untuk menyelesaikan
                pendaftaran akun PROXIMITY WIFI.
              </p>

              {!token ? (
                <div className="account-notice" role="alert">
                  <strong>Tautan verifikasi tidak tersedia</strong>
                  <span>
                    Token tidak ditemukan. Silakan buka tautan verifikasi
                    lengkap yang dikirim ke email Anda.
                  </span>
                </div>
              ) : (
                <div className="account-notice">
                  <strong>Email siap diverifikasi</strong>
                  <span>
                    Tekan tombol di bawah untuk mengonfirmasi alamat email
                    dan menyelesaikan proses pendaftaran.
                  </span>
                </div>
              )}
            </>
          )}

          {message && status === "error" && (
            <div className="registration-error" role="alert">
              {message}
            </div>
          )}

          {status === "ready" && token && (
            <button
              className="verification-button"
              type="button"
              onClick={handleVerification}
              disabled={loading}
            >
              {loading ? "Memverifikasi..." : "Verifikasi Email"}
            </button>
          )}

          <div className="account-links">
            {status === "success" ? (
              <Link href="/masuk">Lanjut ke halaman masuk</Link>
            ) : (
              <Link href="/">Kembali ke beranda</Link>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

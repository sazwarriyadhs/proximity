import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  const adminUrl = process.env.ADMIN_APP_URL;

  if (adminUrl) {
    redirect(adminUrl);
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 24,
        background: "#020b07",
        color: "#f4fff7",
        fontFamily: "sans-serif"
      }}
    >
      <section style={{ maxWidth: 560, textAlign: "center" }}>
        <p style={{ color: "#39ff14", letterSpacing: 3, fontWeight: 700 }}>
          PROXIMITY WIFI
        </p>
        <h1>Dashboard belum dikonfigurasi</h1>
        <p style={{ color: "#91a99a", lineHeight: 1.8 }}>
          Alamat aplikasi Admin belum ditetapkan. Atur variabel ADMIN_APP_URL
          setelah URL aplikasi Admin dan mekanisme autentikasi antar-aplikasi
          siap digunakan.
        </p>
        <Link href="/" style={{ color: "#39ff14" }}>
          Kembali ke beranda
        </Link>
      </section>
    </main>
  );
}

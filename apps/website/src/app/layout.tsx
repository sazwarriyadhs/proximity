import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PROXIMITY WIFI — Hubungkan Pelanggan, Kembangkan Bisnis",
    template: "%s | PROXIMITY WIFI"
  },
  description:
    "Platform pemasaran berbasis lokasi dan jaringan perdagangan lokal untuk menghubungkan bisnis, lokasi usaha, dan interaksi pelanggan melalui teknologi WiFi.",
  applicationName: "PROXIMITY WIFI",
  keywords: [
    "PROXIMITY WIFI",
    "Pemasaran Berbasis Lokasi",
    "Pemasaran WiFi",
    "Jaringan Perdagangan Lokal",
    "Interaksi Pelanggan",
    "Intelijen Bisnis"
  ],
  openGraph: {
    title: "PROXIMITY WIFI — Hubungkan Pelanggan, Kembangkan Bisnis",
    description: "Hubungkan lokasi usaha, interaksi pelanggan, dan promosi digital.",
    type: "website",
    locale: "id_ID",
    siteName: "PROXIMITY WIFI",
    images: ["/images/hero/proximity-wifi-hero.png"]
  },
  icons: {
    icon: "/branding/proximity-wifi-logo-square.png",
    apple: "/branding/proximity-wifi-logo-square.png"
  }
};

export const viewport: Viewport = {
  themeColor: "#020B07",
  colorScheme: "dark"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

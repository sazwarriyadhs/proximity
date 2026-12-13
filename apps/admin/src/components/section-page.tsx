"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import LanguageSwitcher from "@/components/language-switcher";

type SectionKey =
  | "merchant"
  | "wifi"
  | "campaign"
  | "promotion-engine"
  | "customers"
  | "coupon-redemption";

const pages = {
  merchant: {
    id: {
      title: "Manajemen Merchant",
      description: "Kelola profil, lokasi, kategori, dan status merchant dalam jaringan PROXIMITY WIFI.",
      metrics: [["Total Merchant", "128"], ["Merchant Aktif", "112"], ["Menunggu Verifikasi", "8"]],
      columns: ["NAMA MERCHANT", "KATEGORI", "LOKASI", "STATUS"],
      rows: [
        ["Kopi Nusantara", "Kuliner & Minuman", "Bogor", "Aktif"],
        ["Urban Fashion", "Fashion & Retail", "Jakarta", "Aktif"],
        ["Laundry Express", "Jasa & Perawatan", "Depok", "Aktif"],
        ["Sinar Elektronik", "Elektronik", "Bogor", "Menunggu"],
      ],
    },
    en: {
      title: "Merchant Management",
      description: "Manage merchant profiles, locations, categories, and network status.",
      metrics: [["Total Merchants", "128"], ["Active Merchants", "112"], ["Pending Verification", "8"]],
      columns: ["MERCHANT NAME", "CATEGORY", "LOCATION", "STATUS"],
      rows: [
        ["Kopi Nusantara", "Food & Beverage", "Bogor", "Active"],
        ["Urban Fashion", "Fashion & Retail", "Jakarta", "Active"],
        ["Laundry Express", "Services & Care", "Depok", "Active"],
        ["Sinar Elektronik", "Electronics", "Bogor", "Pending"],
      ],
    },
  },
  wifi: {
    id: {
      title: "Manajemen Jaringan WiFi",
      description: "Pantau SSID, perangkat jaringan, konektivitas, dan integrasi WiFi merchant.",
      metrics: [["Total Access Point", "156"], ["Online", "142"], ["Offline", "14"]],
      columns: ["SSID / JARINGAN", "MERCHANT", "PLATFORM", "STATUS"],
      rows: [
        ["KOPI-NUSANTARA-WIFI", "Kopi Nusantara", "MikroTik", "Online"],
        ["URBAN-GUEST", "Urban Fashion", "UniFi", "Online"],
        ["LAUNDRY-FREE-WIFI", "Laundry Express", "Omada", "Online"],
        ["SINAR-GUEST", "Sinar Elektronik", "OpenWrt", "Offline"],
      ],
    },
    en: {
      title: "WiFi Network Management",
      description: "Monitor SSIDs, network devices, connectivity, and merchant WiFi integrations.",
      metrics: [["Total Access Points", "156"], ["Online", "142"], ["Offline", "14"]],
      columns: ["SSID / NETWORK", "MERCHANT", "PLATFORM", "STATUS"],
      rows: [
        ["KOPI-NUSANTARA-WIFI", "Kopi Nusantara", "MikroTik", "Online"],
        ["URBAN-GUEST", "Urban Fashion", "UniFi", "Online"],
        ["LAUNDRY-FREE-WIFI", "Laundry Express", "Omada", "Online"],
        ["SINAR-GUEST", "Sinar Elektronik", "OpenWrt", "Offline"],
      ],
    },
  },
  campaign: {
    id: {
      title: "Campaign Management",
      description: "Kelola kampanye pemasaran dan jadwal promosi dari seluruh merchant.",
      metrics: [["Total Campaign", "64"], ["Sedang Berjalan", "28"], ["Terjadwal", "12"]],
      columns: ["NAMA CAMPAIGN", "MERCHANT", "PERIODE", "STATUS"],
      rows: [
        ["Weekend Coffee Deals", "Kopi Nusantara", "10–15 Des 2026", "Aktif"],
        ["Holiday Fashion Sale", "Urban Fashion", "12–31 Des 2026", "Terjadwal"],
        ["Laundry Happy Hour", "Laundry Express", "10–20 Des 2026", "Aktif"],
        ["Electronics Year End", "Sinar Elektronik", "1–9 Des 2026", "Selesai"],
      ],
    },
    en: {
      title: "Campaign Management",
      description: "Manage marketing campaigns and promotional schedules across merchants.",
      metrics: [["Total Campaigns", "64"], ["Running", "28"], ["Scheduled", "12"]],
      columns: ["CAMPAIGN NAME", "MERCHANT", "PERIOD", "STATUS"],
      rows: [
        ["Weekend Coffee Deals", "Kopi Nusantara", "10–15 Dec 2026", "Active"],
        ["Holiday Fashion Sale", "Urban Fashion", "12–31 Dec 2026", "Scheduled"],
        ["Laundry Happy Hour", "Laundry Express", "10–20 Dec 2026", "Active"],
        ["Electronics Year End", "Sinar Elektronik", "1–9 Dec 2026", "Completed"],
      ],
    },
  },
  "promotion-engine": {
    id: {
      title: "Promotion Engine",
      description: "Pusat konfigurasi aturan diskon, BOGO, bundling, cashback, dan promosi otomatis.",
      metrics: [["Jenis Promosi", "8"], ["Aturan Aktif", "32"], ["Promosi Terjadwal", "11"]],
      columns: ["NAMA PROMOSI", "MEKANISME", "KONFIGURASI", "STATUS"],
      rows: [
        ["Coffee BOGO", "Buy One Get One", "Diskon 50% produk kedua", "Aktif"],
        ["Fashion Weekend", "Percentage Discount", "Diskon 30%", "Aktif"],
        ["Laundry Cashback", "Cashback", "Rp10.000 minimum Rp50.000", "Terjadwal"],
        ["Electronics Bundle", "Bundle / Combo", "Paket produk khusus", "Draft"],
      ],
    },
    en: {
      title: "Promotion Engine",
      description: "Configure discount rules, BOGO, bundles, cashback, and automated promotions.",
      metrics: [["Promotion Types", "8"], ["Active Rules", "32"], ["Scheduled Promotions", "11"]],
      columns: ["PROMOTION NAME", "MECHANISM", "CONFIGURATION", "STATUS"],
      rows: [
        ["Coffee BOGO", "Buy One Get One", "50% off second product", "Active"],
        ["Fashion Weekend", "Percentage Discount", "30% discount", "Active"],
        ["Laundry Cashback", "Cashback", "Rp10,000 minimum Rp50,000", "Scheduled"],
        ["Electronics Bundle", "Bundle / Combo", "Special product bundle", "Draft"],
      ],
    },
  },
  customers: {
    id: {
      title: "Manajemen Pelanggan",
      description: "Pahami interaksi pengunjung, aktivitas pelanggan, dan riwayat promosi.",
      metrics: [["Total Pelanggan", "8.420"], ["Pengunjung Hari Ini", "2.481"], ["Pelanggan Kembali", "38,5%"]],
      columns: ["PELANGGAN", "KONTAK", "KUNJUNGAN", "KUPON", "STATUS"],
      rows: [
        ["Pelanggan #1001", "08•••••1201", "12", "5", "Aktif"],
        ["Pelanggan #1002", "08•••••1202", "8", "3", "Aktif"],
        ["Pelanggan #1003", "08•••••1203", "3", "1", "Aktif"],
        ["Pelanggan #1004", "Belum tersedia", "1", "0", "Baru"],
      ],
    },
    en: {
      title: "Customer Management",
      description: "Understand visitor interactions, customer activity, and promotion history.",
      metrics: [["Total Customers", "8,420"], ["Today's Visitors", "2,481"], ["Returning Customers", "38.5%"]],
      columns: ["CUSTOMER", "CONTACT", "VISITS", "COUPONS", "STATUS"],
      rows: [
        ["Customer #1001", "08•••••1201", "12", "5", "Active"],
        ["Customer #1002", "08•••••1202", "8", "3", "Active"],
        ["Customer #1003", "08•••••1203", "3", "1", "Active"],
        ["Customer #1004", "Unavailable", "1", "0", "New"],
      ],
    },
  },
  "coupon-redemption": {
    id: {
      title: "Penukaran Kupon",
      description: "Pantau penerbitan, validasi, dan penukaran kupon promosi di merchant.",
      metrics: [["Kupon Diterbitkan", "1.420"], ["Berhasil Ditukarkan", "347"], ["Menunggu Penukaran", "628"]],
      columns: ["KODE KUPON", "MERCHANT", "CAMPAIGN", "STATUS"],
      rows: [
        ["PRX-BOGO-001", "Kopi Nusantara", "Coffee BOGO", "Diterbitkan"],
        ["PRX-FASH-002", "Urban Fashion", "Fashion Weekend", "Ditukarkan"],
        ["PRX-LAUN-003", "Laundry Express", "Laundry Cashback", "Diterbitkan"],
        ["PRX-ELEC-004", "Sinar Elektronik", "Electronics Bundle", "Kedaluwarsa"],
      ],
    },
    en: {
      title: "Coupon Redemption",
      description: "Monitor coupon issuance, validation, and redemption across merchants.",
      metrics: [["Coupons Issued", "1,420"], ["Successfully Redeemed", "347"], ["Pending Redemption", "628"]],
      columns: ["COUPON CODE", "MERCHANT", "CAMPAIGN", "STATUS"],
      rows: [
        ["PRX-BOGO-001", "Kopi Nusantara", "Coffee BOGO", "Issued"],
        ["PRX-FASH-002", "Urban Fashion", "Fashion Weekend", "Redeemed"],
        ["PRX-LAUN-003", "Laundry Express", "Laundry Cashback", "Issued"],
        ["PRX-ELEC-004", "Sinar Elektronik", "Electronics Bundle", "Expired"],
      ],
    },
  },
} as const;

export default function SectionPage({ section }: { section: SectionKey }) {
  const { language, t } = useLanguage();
  const data = pages[section][language];

  const navigation = [
    { href: "/", label: t("overview"), icon: "▦" },
    { href: "/merchant", label: t("merchant"), icon: "⌂" },
    { href: "/wifi", label: t("wifi"), icon: "📡" },
    { href: "/campaign", label: t("campaign"), icon: "◈" },
    { href: "/promotion-engine", label: t("promotion"), icon: "🎟" },
    { href: "/customers", label: t("customers"), icon: "♙" },
    { href: "/coupon-redemption", label: t("coupons"), icon: "▤" },
    { href: "/#analytics", label: t("analytics"), icon: "⌁" },
  ];

  return (
    <main className="dashboard-shell">
      <aside className="sidebar">
        <Link href="/" className="brand">
          <img
            src="/branding/proximity-wifi-logo-square.png"
            alt="PROXIMITY WIFI"
            className="brand-icon"
            width="54"
            height="54"
          />
          <div>
            <div className="brand-name">PROXIMITY</div>
            <div className="brand-subtitle">WIFI NETWORK</div>
          </div>
        </Link>

        <div className="workspace-label">{t("workspace")}</div>

        <nav className="navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              className={`nav-item ${item.href === `/${section}` ? "active" : ""}`}
              href={item.href}
            >
              <span>{item.icon}</span> {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="status-dot" /> {t("operational")}
          </div>
          <Link className="nav-item" href="/#settings">
            <span>⚙</span> {t("settings")}
          </Link>
          <div className="profile">
            <div className="avatar">PA</div>
            <div>
              <strong>{t("admin")}</strong>
              <small>{t("superAdmin")}</small>
            </div>
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            {t("platform")} <span>/</span> {data.title}
          </div>
          <div className="topbar-right">
            <LanguageSwitcher />
            <span className="environment"><i /> {t("development")}</span>
            <div className="top-avatar">PA</div>
          </div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow">PROXIMITY MARKETING & LOCAL COMMERCE</div>
              <h1>{data.title}</h1>
              <p>{data.description}</p>
            </div>
          </section>

          <section className="metrics-grid">
            {data.metrics.map((metric) => (
              <article className="metric-card" key={metric[0]}>
                <div className="metric-top">
                  <span>{metric[0]}</span>
                  <div className="metric-icon">◈</div>
                </div>
                <div className="metric-value">{metric[1]}</div>
                <div className="metric-change">DEVELOPMENT PREVIEW</div>
              </article>
            ))}
          </section>

          <section className="panel campaign-panel">
            <div className="panel-heading">
              <div>
                <h2>{data.title}</h2>
                <p>{language === "id" ? "Data simulasi untuk pratinjau antarmuka" : "Sample data for interface preview"}</p>
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    {data.columns.map((column) => <th key={column}>{column}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {data.rows.map((row, index) => (
                    <tr key={`${section}-${index}`}>
                      {row.map((cell, cellIndex) => (
                        <td key={`${section}-${index}-${cellIndex}`}>
                          {cellIndex === row.length - 1 ? (
                            <span className={`status-pill ${
                              /aktif|active|online|ditukarkan|redeemed/i.test(cell)
                                ? "is-active"
                                : /selesai|completed/i.test(cell)
                                  ? "is-done"
                                  : "is-scheduled"
                            }`}>{cell}</span>
                          ) : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <footer className="footer">
            <span>© 2026 PROXIMITY WIFI NETWORK</span>
            <span>DEVELOPMENT PREVIEW · DATA SIMULASI</span>
          </footer>
        </div>
      </section>
    </main>
  );
}

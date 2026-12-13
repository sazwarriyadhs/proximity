import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const features = [
  ["◉", "KONEKTIVITAS WIFI CERDAS", "Kelola pengalaman koneksi WiFi pelanggan melalui integrasi captive portal dan infrastruktur jaringan."],
  ["⌖", "PEMASARAN BERBASIS LOKASI", "Bangun interaksi digital berdasarkan konteks lokasi dan koneksi pelanggan yang telah memberikan persetujuan."],
  ["▥", "ANALISIS DATA", "Pahami aktivitas koneksi, performa lokasi, dan interaksi kampanye melalui data yang tersedia."],
  ["◎", "INTERAKSI PELANGGAN", "Ciptakan pengalaman pelanggan yang relevan dan bantu bisnis membangun hubungan jangka panjang."],
  ["✳", "PROMOSI DIGITAL", "Kelola promosi, penawaran, kupon, jadwal, dan mekanisme kampanye dalam satu platform."],
  ["⌘", "INTELIJEN BISNIS", "Satukan informasi operasional dan performa jaringan untuk mendukung keputusan bisnis."]
];

const sectors = [
  ["☕", "MAKANAN & MINUMAN", "Kafe, restoran, kedai, dan jaringan kuliner."],
  ["◇", "RITEL & PUSAT BELANJA", "Toko, pusat perbelanjaan, dan gerai perdagangan."],
  ["⌂", "HOTEL & PERHOTELAN", "Hotel, resor, penginapan, dan ruang publik."],
  ["▤", "SUPERMARKET", "Minimarket, pasar swalayan, dan pusat kebutuhan."],
  ["✚", "KESEHATAN & KEBUGARAN", "Klinik, pusat kebugaran, dan layanan kesehatan."],
  ["⚙", "JASA & OTOMOTIF", "Bengkel, ruang pamer, dan penyedia jasa."]
];

function NetworkGraphic() {
  const nodes = [
    ["node-cafe", "☕", "KAFE"],
    ["node-retail", "◇", "RITEL"],
    ["node-hotel", "⌂", "HOTEL"],
    ["node-market", "▤", "PASAR"],
    ["node-life", "✳", "GAYA HIDUP"],
    ["node-service", "⚙", "LAYANAN"]
  ];

  return (
    <div className="network-graphic" role="img" aria-label="Ilustrasi konseptual jaringan bisnis yang saling terhubung">
      <div className="network-orbit orbit-a" />
      <div className="network-orbit orbit-b" />
      <div className="network-lines"><i /><i /><i /><i /><i /><i /></div>
      <div className="network-center">
        <span className="center-pulse" />
        <Image src="/branding/proximity-wifi-logo-square.png" alt="PROXIMITY WIFI" width={44} height={44} priority />
        <small>TERHUBUNG</small>
      </div>
      {nodes.map(([className, icon, label]) => (
        <div className={`network-node ${className}`} key={className}>
          <span>{icon}</span><small>{label}</small>
        </div>
      ))}
      <div className="network-caption">ILUSTRASI EKOSISTEM TERHUBUNG</div>
    </div>
  );
}

function SectionTitle({ eyebrow, title, description }: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="home">
          <div className="hero-cover" />
          <div className="hero-grid" />
          <div className="hero-content page-container">
            <div className="hero-copy">
              <span className="eyebrow"><i className="status-light" /> PLATFORM PEMASARAN BERBASIS LOKASI</span>
              <h1>HUBUNGKAN ORANG,<br /><span>KEMBANGKAN BISNIS.</span></h1>
              <h2>Pemasaran Berbasis Lokasi Cerdas<br />& Jaringan Perdagangan Lokal</h2>
              <p>Hubungkan bisnis Anda dengan pelanggan di sekitar melalui teknologi WiFi cerdas. Satukan lokasi usaha, interaksi pelanggan, dan promosi digital dalam satu jaringan terintegrasi.</p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/daftar">MULAI SEKARANG <span>↗</span></Link>
                <Link className="button button-outline" href="/solusi">JELAJAHI PLATFORM <span>→</span></Link>
              </div>
              <div className="hero-meta"><span>◉</span> KONEKTIVITAS WIFI <i /> <span>⌖</span> PERDAGANGAN LOKAL <i /> <span>▥</span> INTELIJEN BISNIS</div>
            </div>
            <div className="hero-side"><NetworkGraphic /></div>
          </div>
          <div className="hero-bottom"><span>01 / CONNECT</span><span>TEKNOLOGI YANG MENDEKATKAN BISNIS</span><span>JELAJAHI PLATFORM ↓</span></div>
        </section>

        <section className="trust-strip">
          <div className="page-container trust-grid">
            <div className="trust-intro"><span className="eyebrow">SATU PLATFORM TERINTEGRASI</span><strong>Dirancang untuk ekosistem<br />bisnis yang saling terhubung.</strong></div>
            <div className="trust-item"><strong>Multi-tenant</strong><span>ORGANISASI TERPISAH</span></div>
            <div className="trust-item"><strong>Multi-lokasi</strong><span>PENGELOLAAN CABANG</span></div>
            <div className="trust-item"><strong>Berbasis Data</strong><span>WAWASAN BISNIS</span></div>
          </div>
        </section>

        <section className="section features-section" id="features">
          <div className="page-container">
            <SectionTitle eyebrow="01 — KEMAMPUAN PLATFORM" title="Semua yang Dibutuhkan Bisnis untuk Berkembang" description="Solusi terpadu untuk konektivitas WiFi, interaksi berbasis lokasi, promosi, dan intelijen bisnis." />
            <div className="feature-grid">
              {features.map(([icon, title, text], index) => (
                <article className="feature-card" key={title}>
                  <div className="card-topline"><span>0{index + 1} / KEMAMPUAN</span><span className="card-icon">{icon}</span></div>
                  <h3>{title}</h3><p>{text}</p>
                  <span className="card-arrow">↗</span>
                </article>
              ))}
            </div>
            <div className="section-more"><Link className="text-link" href="/fitur">LIHAT SELURUH FITUR <span>↗</span></Link></div>
          </div>
        </section>

        <section className="section ecosystem-section">
          <div className="page-container ecosystem-layout">
            <div className="ecosystem-copy">
              <span className="eyebrow">02 — PERDAGANGAN LOKAL TERHUBUNG</span>
              <h2>SATU JARINGAN.<br /><span>BANYAK BISNIS.</span></h2>
              <p>Satu jaringan cerdas yang menghubungkan berbagai kategori usaha, lokasi, dan pengalaman pelanggan.</p>
              <p>Setiap organisasi mengelola kegiatan dan lokasi usahanya sendiri dalam ruang kerja yang terpisah.</p>
              <Link className="text-link" href="/solusi">JELAJAHI SOLUSI <span>↗</span></Link>
            </div>
            <NetworkGraphic />
          </div>
        </section>

        <section className="section how-section">
          <div className="page-container">
            <SectionTitle eyebrow="03 — PERJALANAN PELANGGAN" title="Cara Kerja Platform" description="Alur konseptual dari kunjungan langsung menuju koneksi, interaksi digital, dan wawasan bisnis." />
            <div className="journey-grid">
              {[
                ["01", "KUNJUNGAN", "⌖", "Pelanggan datang ke lokasi usaha yang berpartisipasi."],
                ["02", "KONEKSI", "◉", "Pelanggan terhubung melalui jaringan WiFi bisnis."],
                ["03", "INTERAKSI", "✳", "Portal WiFi dapat menampilkan informasi atau penawaran yang relevan."],
                ["04", "ANALISIS", "▥", "Bisnis meninjau informasi jaringan dan performa kampanye yang tersedia."]
              ].map(([number, title, icon, text], index) => (
                <article className="journey-step" key={number}>
                  <div className="step-number">{number}<span>LANGKAH</span></div>
                  <div className="step-visual"><span>{icon}</span></div>
                  <h3>{title}</h3><p>{text}</p>
                  {index < 3 && <div className="step-connector">———→</div>}
                </article>
              ))}
            </div>
            <p className="consent-note">Interaksi dan komunikasi dengan pelanggan harus mengikuti ketentuan persetujuan, privasi, serta kebijakan jaringan yang berlaku.</p>
          </div>
        </section>

        <section className="section industries-section">
          <div className="page-container">
            <SectionTitle eyebrow="04 — SOLUSI BERBAGAI SEKTOR" title="Untuk Berbagai Jenis Bisnis" description="Pendekatan platform yang dapat diterapkan pada berbagai model bisnis dan lingkungan pelanggan." />
            <div className="industry-grid">
              {sectors.map(([icon, title, text], index) => (
                <article className="industry-card" key={title}>
                  <span className="industry-index">0{index + 1}</span>
                  <span className="industry-icon">{icon}</span>
                  <h3>{title}</h3><p>{text}</p>
                </article>
              ))}
            </div>
            <div className="section-more"><Link className="text-link" href="/solusi">JELAJAHI SOLUSI SEKTOR <span>↗</span></Link></div>
          </div>
        </section>

        <section className="section benefits-section">
          <div className="page-container benefits-layout">
            <div className="benefits-heading">
              <span className="eyebrow">05 — PENDEKATAN PLATFORM</span>
              <h2>Jadikan Setiap<br /><span>Koneksi</span><br />Berarti.</h2>
              <p>Dekatkan pengalaman pelanggan dan intelijen bisnis melalui pendekatan pemasaran yang terintegrasi.</p>
            </div>
            <div className="benefits-grid">
              {[
                ["♡", "PENGALAMAN PELANGGAN", "Pengalaman WiFi yang mudah, konsisten, dan relevan."],
                ["↗", "PENJUALAN & LOYALITAS", "Dukung promosi dan hubungan pelanggan berkelanjutan."],
                ["✳", "PEMASARAN CERDAS", "Kelola kampanye berdasarkan konteks dan tujuan bisnis."],
                ["⌘", "JARINGAN FLEKSIBEL", "Dirancang untuk organisasi dan banyak lokasi."],
                ["▥", "WAWASAN BISNIS", "Gunakan data yang tersedia untuk memahami performa."]
              ].map(([icon, title, text], index) => (
                <article className="benefit-card" key={title}>
                  <span className="benefit-icon">{icon}</span><small>0{index + 1}</small>
                  <h3>{title}</h3><p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section pricing-section">
          <div className="page-container">
            <SectionTitle eyebrow="06 — HARGA TRANSPARAN" title="Harga Berdasarkan Jumlah Cabang" description="Mulai dari satu lokasi dan perluas jaringan seiring perkembangan bisnis." />
            <div className="pricing-layout">
              <article className="pricing-main">
                <span className="eyebrow">CABANG PERTAMA</span>
                <div className="price">Rp200.000<span> / bulan</span></div>
                <p>Biaya langganan bulanan untuk cabang usaha pertama.</p>
                <div className="price-divider" />
                <div className="additional-price"><strong>+ Rp150.000</strong><span>untuk setiap cabang tambahan per bulan</span></div>
                <ul>
                  <li>Akun organisasi terpusat</li>
                  <li>Pengelolaan berdasarkan cabang</li>
                  <li>Pengelolaan WiFi dan promosi</li>
                  <li>Fitur sesuai konfigurasi langganan</li>
                </ul>
                <Link className="button button-primary" href="/harga">DETAIL HARGA <span>↗</span></Link>
              </article>
              <div className="pricing-examples">
                <span className="eyebrow">CONTOH HARGA BULANAN</span>
                <div className="price-example"><div><strong>01</strong><span>1 CABANG</span></div><b>Rp200.000</b></div>
                <div className="price-example"><div><strong>05</strong><span>5 CABANG</span></div><b>Rp800.000</b></div>
                <div className="price-example"><div><strong>10</strong><span>10 CABANG</span></div><b>Rp1.550.000</b></div>
                <p>Rumus: Rp200.000 untuk cabang pertama + Rp150.000 untuk setiap cabang tambahan.</p>
                <div className="trial-note"><span>✳</span><div><strong>INFORMASI UJI COBA</strong><p>Ketentuan dan durasi uji coba akan diinformasikan secara resmi sebelum pendaftaran diaktifkan.</p></div></div>
              </div>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="cta-glow" />
          <div className="page-container cta-content">
            <span className="eyebrow">MASA DEPAN PERDAGANGAN LOKAL</span>
            <h2>BANGUN BISNIS YANG<br /><span>LEBIH CERDAS DAN TERHUBUNG.</span></h2>
            <p>Hubungkan lokasi. Pahami pelanggan. Kembangkan bisnis.</p>
            <Link className="button button-primary cta-button" href="/kontak">HUBUNGI KAMI <span>↗</span></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}


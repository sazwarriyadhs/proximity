import Image from "next/image";
import Link from "next/link";

const links = [
  ["Beranda", "/"],
  ["Fitur", "/fitur"],
  ["Solusi", "/solusi"],
  ["Harga", "/harga"],
  ["Tentang", "/tentang"],
  ["Kontak", "/kontak"]
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="nav-container">
        <Link className="brand" href="/" aria-label="PROXIMITY WIFI - Beranda">
          <Image
            src="/branding/proximity-wifi-logo-horizontal.png"
            alt="PROXIMITY WIFI"
            width={220}
            height={64}
            priority
          />
        </Link>
        <nav className="main-nav" aria-label="Navigasi utama">
          {links.map(([label, href]) => (
            <Link href={href} key={href}>{label.toUpperCase()}</Link>
          ))}
        </nav>
        <Link className="nav-cta" href="/daftar">
          MULAI SEKARANG <span>↗</span>
        </Link>
      </div>
    </header>
  );
}

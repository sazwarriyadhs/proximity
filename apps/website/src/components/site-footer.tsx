import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "PLATFORM",
    links: [
      ["Fitur", "/fitur"],
      ["Cara Kerja", "/solusi"],
      ["Harga", "/harga"]
    ]
  },
  {
    title: "PERUSAHAAN",
    links: [
      ["Tentang Kami", "/tentang"],
      ["Kontak", "/kontak"]
    ]
  },
  {
    title: "AKUN",
    links: [
      ["Daftar", "/daftar"],
      ["Masuk", "/masuk"]
    ]
  },
  {
    title: "INFORMASI",
    links: [
      ["Kebijakan Privasi", "/kebijakan-privasi"],
      ["Syarat & Ketentuan", "/syarat-ketentuan"]
    ]
  }
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Image
              src="/branding/proximity-wifi-logo-horizontal.png"
              alt="PROXIMITY WIFI"
              width={210}
              height={62}
            />
            <p>Pemasaran berbasis lokasi dan jaringan perdagangan lokal.</p>
            <span>HUBUNGKAN PELANGGAN. KEMBANGKAN BISNIS.</span>
          </div>
          {columns.map((column) => (
            <div className="footer-column" key={column.title}>
              <strong>{column.title}</strong>
              {column.links.map(([label, href]) => (
                <Link href={href} key={href}>{label}</Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PROXIMITY WIFI.</span>
          <span>PEMASARAN BERBASIS LOKASI & PERDAGANGAN LOKAL</span>
          <Link href="/">KEMBALI KE BERANDA ↑</Link>
        </div>
      </div>
    </footer>
  );
}

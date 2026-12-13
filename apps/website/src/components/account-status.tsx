import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export function AccountStatus({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <>
      <SiteHeader />
      <main className="account-page">
        <section className="account-card">
          <span className="eyebrow">AKSES PROXIMITY WIFI</span>
          <div className="account-symbol"><Image src="/branding/proximity-wifi-logo-square.png" alt="PROXIMITY WIFI" width={88} height={88} priority /></div>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="account-notice">
            <strong>Layanan akun belum diaktifkan</strong>
            <span>
              Fitur ini memerlukan layanan autentikasi dan email transaksional
              yang terhubung ke backend. Kami tidak akan menerima atau
              memproses data akun sebelum layanan tersebut siap.
            </span>
          </div>
          <div className="account-links">
            <Link href="/">Kembali ke beranda</Link>
            <Link href="/harga">Lihat harga platform</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}




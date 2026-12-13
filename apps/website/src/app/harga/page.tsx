import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Harga",
  description: "Informasi harga langganan PROXIMITY WIFI berdasarkan jumlah cabang usaha."
};

export default function Page() {
  return <InfoPage
    eyebrow="HARGA TRANSPARAN"
    title="Satu Harga Dasar, Fleksibel untuk Banyak Cabang"
    intro="Model harga PROXIMITY WIFI dihitung berdasarkan jumlah cabang yang dikelola dalam satu organisasi."
    sections={[
      { title: "Cabang pertama", paragraphs: ["Rp200.000 per bulan untuk cabang usaha pertama."] },
      { title: "Setiap cabang tambahan", paragraphs: ["Rp150.000 per bulan untuk cabang kedua dan setiap cabang berikutnya."] },
      { title: "Contoh perhitungan", bullets: ["1 cabang: Rp200.000 per bulan", "2 cabang: Rp350.000 per bulan", "5 cabang: Rp800.000 per bulan", "10 cabang: Rp1.550.000 per bulan"] },
      { title: "Rumus biaya bulanan", paragraphs: ["Total biaya = Rp200.000 + (jumlah cabang - 1) × Rp150.000. Perhitungan ini berlaku untuk satu atau lebih cabang."] },
      { title: "Pajak dan biaya tambahan", paragraphs: ["Perlakuan pajak, biaya instalasi, perangkat jaringan, integrasi khusus, dan layanan tambahan perlu dikonfirmasi dalam penawaran resmi. Tidak ada biaya tersebut yang diasumsikan sudah termasuk dalam angka langganan di halaman ini."] },
      { title: "Uji coba dan aktivasi", paragraphs: ["Durasi, persyaratan, dan ketentuan masa uji coba belum ditetapkan pada informasi harga ini. Ketentuan final harus disampaikan sebelum pengguna menyetujui pendaftaran atau aktivasi langganan."] }
    ]}
    action={{ label: "Hubungi tim PROXIMITY WIFI", href: "/kontak" }}
  />;
}

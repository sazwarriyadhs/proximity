import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Solusi",
  description: "Solusi pemasaran WiFi dan perdagangan lokal untuk berbagai sektor usaha."
};

export default function Page() {
  return <InfoPage
    eyebrow="SOLUSI BERBAGAI SEKTOR"
    title="Satu Pendekatan untuk Beragam Jenis Usaha"
    intro="Konektivitas WiFi dapat menjadi bagian dari pengalaman pelanggan dan kegiatan pemasaran di berbagai lingkungan usaha. PROXIMITY WIFI dirancang dengan pendekatan yang dapat disesuaikan menurut kebutuhan organisasi."
    sections={[
      { title: "Makanan dan minuman", paragraphs: ["Kafe, restoran, kedai, dan jaringan kuliner dapat menghubungkan pengalaman WiFi dengan informasi menu, promosi, dan komunikasi pelanggan."] },
      { title: "Ritel dan pusat perbelanjaan", paragraphs: ["Dukung pengalaman pengunjung di toko dan pusat belanja melalui jaringan WiFi serta informasi promosi yang relevan."] },
      { title: "Hotel dan perhotelan", paragraphs: ["Integrasikan pengalaman koneksi pengunjung dengan kebutuhan komunikasi dan informasi layanan di lingkungan perhotelan."] },
      { title: "Supermarket dan minimarket", paragraphs: ["Dukung kegiatan pemasaran dan komunikasi di lokasi perdagangan dengan pengelolaan promosi yang terstruktur."] },
      { title: "Kesehatan dan kebugaran", paragraphs: ["Fasilitas kesehatan dan kebugaran dapat mempertimbangkan konektivitas pengunjung dengan perhatian khusus pada privasi dan sensitivitas informasi."] },
      { title: "Jasa dan otomotif", paragraphs: ["Bengkel, ruang pamer, dan penyedia jasa dapat menggunakan konektivitas sebagai salah satu titik interaksi dengan pengunjung."] },
      { title: "Implementasi sesuai kondisi lokasi", paragraphs: ["Kebutuhan perangkat, konfigurasi jaringan, integrasi, dan ketersediaan fitur perlu dinilai untuk setiap implementasi. Tidak semua perangkat atau penyedia jaringan otomatis kompatibel."] }
    ]}
    action={{ label: "Pelajari struktur harga", href: "/harga" }}
  />;
}

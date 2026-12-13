import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Fitur",
  description: "Kenali kemampuan PROXIMITY WIFI untuk konektivitas, pemasaran berbasis lokasi, promosi, dan analisis bisnis."
};

export default function Page() {
  return <InfoPage
    eyebrow="KEMAMPUAN PLATFORM"
    title="Fitur untuk Menghubungkan Bisnis dan Pelanggan"
    intro="PROXIMITY WIFI dirancang untuk membantu bisnis mengelola konektivitas WiFi, interaksi pelanggan, promosi, dan informasi operasional dalam satu pendekatan terintegrasi."
    sections={[
      { title: "Konektivitas WiFi dan captive portal", paragraphs: ["Integrasikan pengalaman koneksi WiFi dengan identitas dan kebutuhan lokasi usaha. Implementasi teknis bergantung pada kompatibilitas perangkat jaringan dan konfigurasi yang digunakan."] },
      { title: "Pemasaran berbasis lokasi", paragraphs: ["Bangun pengalaman komunikasi yang relevan berdasarkan konteks lokasi. Pengumpulan dan penggunaan data harus didasarkan pada persetujuan serta dasar pemrosesan yang sah."] },
      { title: "Pengelolaan promosi dan kupon", paragraphs: ["Susun penawaran, promosi, kupon, dan periode kampanye untuk mendukung kegiatan pemasaran di lokasi usaha."] },
      { title: "Pengelolaan organisasi dan cabang", paragraphs: ["Kelola organisasi dan lokasi usaha dalam struktur yang terpisah. Setiap organisasi memiliki ruang pengelolaan sesuai hak aksesnya."] },
      { title: "Analisis dan wawasan bisnis", paragraphs: ["Gunakan data yang benar-benar tersedia dari integrasi dan aktivitas platform untuk memahami performa jaringan serta kampanye. Ketersediaan metrik bergantung pada implementasi dan sumber data."] },
      { title: "Privasi dan kendali data", paragraphs: ["Pengelolaan informasi pelanggan perlu menerapkan pembatasan akses, transparansi tujuan, pengamanan data, dan mekanisme pemenuhan hak subjek data."] }
    ]}
    action={{ label: "Lihat solusi berdasarkan sektor", href: "/solusi" }}
  />;
}

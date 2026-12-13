import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Informasi kontak dan pertanyaan mengenai PROXIMITY WIFI."
};

export default function Page() {
  return <InfoPage
    eyebrow="KONTAK"
    title="Mari Bicarakan Kebutuhan Bisnis Anda"
    intro="Untuk pertanyaan mengenai implementasi, kompatibilitas perangkat, kebutuhan multi-cabang, dan penawaran PROXIMITY WIFI, gunakan kanal kontak resmi yang akan dicantumkan setelah dikonfirmasi."
    sections={[
      { title: "Konsultasi kebutuhan", paragraphs: ["Siapkan gambaran jumlah lokasi, jenis usaha, infrastruktur WiFi yang digunakan, dan kebutuhan pemasaran agar pembahasan implementasi lebih terarah."] },
      { title: "Informasi harga", paragraphs: ["Model harga dasar dihitung berdasarkan jumlah cabang. Biaya perangkat, instalasi, pajak, atau integrasi khusus perlu dikonfirmasi secara terpisah."] },
      { title: "Dukungan teknis", paragraphs: ["Ketersediaan dukungan teknis, jam layanan, dan jalur pelaporan akan diinformasikan melalui kanal layanan resmi ketika layanan operasional telah ditetapkan."] },
      { title: "Kanal komunikasi resmi", paragraphs: ["Alamat email, nomor telepon, dan alamat kantor belum dicantumkan karena perlu konfirmasi pemilik layanan. Kami tidak menampilkan alamat kontak yang belum diverifikasi."] }
    ]}
    action={{ label: "Lihat informasi harga", href: "/harga" }}
  />;
}

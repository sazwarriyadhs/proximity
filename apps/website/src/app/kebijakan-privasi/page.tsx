import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Informasi prinsip privasi dan pengelolaan data pada PROXIMITY WIFI."
};

export default function Page() {
  return <InfoPage
    eyebrow="INFORMASI PRIVASI"
    title="Kebijakan Privasi"
    intro="Halaman ini merupakan kerangka informasi privasi. Sebelum layanan diluncurkan, dokumen harus dilengkapi dengan identitas badan usaha pengelola, proses data aktual, penyedia layanan, masa retensi, dan kanal permintaan hak pengguna."
    sections={[
      { title: "Ruang lingkup", paragraphs: ["Kebijakan final akan menjelaskan pemrosesan data pada situs web, aplikasi, layanan WiFi, captive portal, promosi, dan layanan terkait yang benar-benar dioperasikan oleh PROXIMITY WIFI."] },
      { title: "Jenis informasi", paragraphs: ["Bergantung pada fitur yang diaktifkan, informasi dapat mencakup data akun, informasi organisasi dan lokasi, data teknis koneksi, catatan interaksi, serta informasi yang diberikan pengguna. Jenis data aktual harus dijelaskan secara spesifik sebelum pengumpulan dilakukan."] },
      { title: "Tujuan pemrosesan", paragraphs: ["Data hanya boleh diproses untuk tujuan yang diberitahukan, seperti penyediaan layanan, pengelolaan akun, keamanan, dukungan, dan aktivitas pemasaran yang memiliki dasar pemrosesan yang sah."] },
      { title: "Persetujuan dan pilihan pengguna", paragraphs: ["Persetujuan harus diminta ketika diperlukan dan tidak boleh disamarkan sebagai syarat yang tidak relevan. Pengguna perlu memperoleh informasi tentang pilihan, penarikan persetujuan, dan konsekuensi yang berlaku."] },
      { title: "Pembagian dan penyedia layanan", paragraphs: ["Dokumen final harus mengidentifikasi kategori penerima data, termasuk penyedia hosting, infrastruktur, analitik, jaringan, dan layanan email apabila digunakan. Pembagian data harus dibatasi sesuai kebutuhan dan perjanjian yang berlaku."] },
      { title: "Keamanan dan retensi", paragraphs: ["Pengelola harus menerapkan pengamanan yang sesuai dengan risiko serta menetapkan masa retensi untuk setiap kategori data. Rincian kontrol keamanan dan jadwal retensi perlu diverifikasi berdasarkan implementasi aktual."] },
      { title: "Hak pengguna dan kontak", paragraphs: ["Dokumen final harus menjelaskan cara pengguna mengajukan akses, koreksi, penghapusan, penarikan persetujuan, atau permintaan lain sesuai peraturan yang berlaku. Identitas pengendali data dan kanal permintaan resmi harus dilengkapi sebelum publikasi final."] },
      { title: "Status dokumen", paragraphs: ["Dokumen ini belum merupakan kebijakan privasi final atau pernyataan bahwa seluruh proses di atas telah diterapkan. Lengkapi dan tinjau dokumen berdasarkan praktik pemrosesan data yang sebenarnya sebelum layanan menerima data pengguna."] }
    ]}
  />;
}

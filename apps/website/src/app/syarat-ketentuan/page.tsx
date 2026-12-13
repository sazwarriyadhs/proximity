import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Syarat dan Ketentuan",
  description: "Kerangka syarat penggunaan layanan PROXIMITY WIFI."
};

export default function Page() {
  return <InfoPage
    eyebrow="KETENTUAN LAYANAN"
    title="Syarat dan Ketentuan"
    intro="Halaman ini merupakan kerangka syarat penggunaan. Ketentuan final harus ditinjau dan disetujui oleh pemilik layanan sebelum pendaftaran, pembayaran, atau penggunaan layanan diaktifkan."
    sections={[
      { title: "Penerimaan ketentuan", paragraphs: ["Ketentuan final akan mengatur akses dan penggunaan situs, akun, platform, jaringan, serta layanan PROXIMITY WIFI. Pengguna harus memperoleh kesempatan membaca ketentuan sebelum menyetujuinya."] },
      { title: "Akun dan organisasi", paragraphs: ["Ketentuan final harus menjelaskan persyaratan pendaftaran, verifikasi email, tanggung jawab pemilik akun, pengelolaan organisasi, serta pembagian hak akses anggota."] },
      { title: "Penggunaan yang diperbolehkan", paragraphs: ["Pengguna wajib menggunakan layanan sesuai hukum, tidak mengganggu keamanan jaringan, tidak menyalahgunakan data, dan tidak melakukan tindakan yang merugikan pengguna atau pihak lain."] },
      { title: "Langganan dan pembayaran", paragraphs: ["Harga dasar yang dipublikasikan adalah Rp200.000 per bulan untuk cabang pertama dan Rp150.000 per bulan untuk setiap cabang tambahan. Siklus penagihan, pajak, metode pembayaran, keterlambatan, pembatalan, dan pengembalian dana harus diatur secara terperinci dalam ketentuan final."] },
      { title: "Uji coba dan perubahan layanan", paragraphs: ["Durasi serta ketentuan uji coba belum ditetapkan di halaman ini. Fitur, batas penggunaan, dan perubahan layanan harus diinformasikan secara transparan sebelum diberlakukan."] },
      { title: "Konten dan data pelanggan", paragraphs: ["Organisasi bertanggung jawab atas dasar pemrosesan, izin, materi promosi, dan komunikasi yang dilakukan kepada pelanggan melalui layanan. Penggunaan data harus sesuai hukum dan kebijakan privasi."] },
      { title: "Ketersediaan dan batas tanggung jawab", paragraphs: ["Ketentuan final perlu menjelaskan pemeliharaan, gangguan pihak ketiga, kompatibilitas perangkat, dukungan, batas tanggung jawab, serta prosedur penanganan keluhan secara wajar."] },
      { title: "Hukum dan penyelesaian sengketa", paragraphs: ["Identitas penyedia layanan, hukum yang berlaku, yurisdiksi, serta mekanisme penyelesaian sengketa harus dikonfirmasi dan ditinjau secara hukum sebelum dokumen ini diberlakukan."] },
      { title: "Status dokumen", paragraphs: ["Dokumen ini belum merupakan kontrak final dan tidak boleh digunakan sebagai pengganti persetujuan hukum yang lengkap."] }
    ]}
  />;
}

import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Tentang PROXIMITY WIFI dan pendekatan pemasaran berbasis lokasi untuk perdagangan lokal."
};

export default function Page() {
  return <InfoPage
    eyebrow="TENTANG PROXIMITY WIFI"
    title="Mendekatkan Konektivitas, Pelanggan, dan Perdagangan Lokal"
    intro="PROXIMITY WIFI dibangun dengan gagasan bahwa konektivitas di lokasi usaha dapat menjadi bagian dari pengalaman pelanggan dan ekosistem perdagangan lokal."
    sections={[
      { title: "Visi", paragraphs: ["Mendorong ekosistem bisnis lokal yang lebih terhubung melalui pemanfaatan konektivitas dan teknologi digital."] },
      { title: "Misi", bullets: ["Menyediakan pendekatan pengelolaan WiFi yang terintegrasi dengan kegiatan usaha.", "Mendukung interaksi pelanggan yang relevan dan bertanggung jawab.", "Membantu organisasi mengelola promosi dan lokasi usaha.", "Mendorong pemanfaatan data secara transparan dan aman."] },
      { title: "Pendekatan teknologi", paragraphs: ["Platform dirancang dengan pendekatan organisasi dan multi-lokasi. Detail implementasi, integrasi perangkat, dan fitur yang tersedia mengikuti versi layanan yang benar-benar dioperasikan."] },
      { title: "Prinsip pengelolaan", bullets: ["Pemisahan data antarorganisasi.", "Penggunaan data sesuai tujuan dan dasar pemrosesan yang sah.", "Kejelasan informasi fitur dan biaya.", "Keamanan akses dan pengelolaan akun."] }
    ]}
    action={{ label: "Jelajahi fitur platform", href: "/fitur" }}
  />;
}

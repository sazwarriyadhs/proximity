import type { Metadata } from "next";
import { AccountStatus } from "@/components/account-status";

export const metadata: Metadata = { title: "Pemulihan Kata Sandi" };

export default function Page() {
  return <AccountStatus
    title="Pemulihan Kata Sandi"
    description="Permintaan pemulihan kata sandi akan tersedia setelah layanan autentikasi dan pengiriman email terintegrasi."
  />;
}

import type { Metadata } from "next";
import { EmailVerification } from "@/components/email-verification";

export const metadata: Metadata = {
  title: "Verifikasi Email",
  description: "Verifikasi alamat email akun PROXIMITY WIFI.",
};

export default function Page() {
  return <EmailVerification />;
}

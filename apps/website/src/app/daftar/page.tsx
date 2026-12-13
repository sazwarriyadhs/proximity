import type { Metadata } from "next";
import { RegistrationForm } from "@/components/registration-form";

export const metadata: Metadata = {
  title: "Daftar Akun",
  description: "Daftarkan bisnis Anda di PROXIMITY WIFI.",
};

export default function Page() {
  return <RegistrationForm />;
}

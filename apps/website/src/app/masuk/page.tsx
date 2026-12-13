import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Masuk",
  description: "Masuk ke akun PROXIMITY WIFI.",
};

export default function Page() {
  return <LoginForm />;
}

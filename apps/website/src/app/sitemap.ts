import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const routes = [
    "",
    "/fitur",
    "/solusi",
    "/harga",
    "/tentang",
    "/kontak",
    "/kebijakan-privasi",
    "/syarat-ketentuan"
  ];

  return routes.map((route) => ({
    url: `${baseUrl.replace(/\/$/, "")}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7
  }));
}

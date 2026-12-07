import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  // Blokir indeks hanya jika eksplisit NEXT_PUBLIC_NOINDEX=true (preview/staging).
  if (process.env.NEXT_PUBLIC_NOINDEX === "true") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/keranjang", "/pesanan/", "/cms"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/keranjang", "/pesanan/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

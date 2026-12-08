import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { CartDrawer } from "@/components/cart-drawer";
import { FloatingBars } from "@/components/floating-bars";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { StoreProvider } from "@/components/store-provider";
import { getProducts, getSettings } from "@/lib/data";
import { toSummary } from "@/lib/product";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { SITE_URL } from "@/lib/utils";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const noindex = process.env.NEXT_PUBLIC_NOINDEX === "true";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const title = `${settings.store_name} — Seafood & Ikan Tawar Segar TPI Muara Angke`;
  const description =
    "Jual seafood & ikan tawar segar dari TPI Muara Angke, Jakarta Utara. Udang, kakap, nila, gurame, patin, kepiting, cumi & kerang. Eceran & grosir, supply resto. Pesan via WhatsApp, kirim Jabodetabek.";
  const verification: Metadata["verification"] = {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
      "boV0qVmQ2Nq_4nVH_bMV3UnfCANhtAxWflp8wxPFTEA",
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${settings.store_name}` },
    description,
    applicationName: settings.store_name,
    // PNG >48px dulu — Google Search mengutamakan ikon kontras & stabil di homepage.
    // Jangan klaim sizes="48x48" pada .ico yang isinya beda (bikin globe default).
    icons: {
      icon: [
        { url: "/favicon.png", type: "image/png", sizes: "96x96" },
        { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
        { url: "/favicon.ico", sizes: "any" },
        { url: "/brand/icon.png", type: "image/png", sizes: "512x512" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    keywords: [
      "syauqi fresh seafood",
      "seafood segar jakarta",
      "jual ikan tawar jakarta",
      "supplier seafood muara angke",
      "udang vaname segar jakarta",
      "ikan nila gurame patin",
      "kepiting bakau hidup",
      "grosir ikan jakarta utara",
      "kirim seafood jabodetabek",
      "tpi muara angke",
      "seafood penjaringan",
      "jual cumi kerang jakarta",
    ],
    authors: [{ name: settings.store_name, url: SITE_URL }],
    creator: settings.store_name,
    publisher: settings.store_name,
    // Jangan set canonical di layout — tiap halaman harus punya URL kanonis sendiri.
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: SITE_URL,
      siteName: settings.store_name,
      title,
      description,
      images: [{ url: DEFAULT_OG_IMAGE, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    category: "shopping",
    verification,
    other: {
      "geo.region": "ID-JK",
      "geo.placename": "Jakarta Utara",
      "geo.position": "-6.1065;106.7752",
      ICBM: "-6.1065, 106.7752",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0A2A4A",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, products] = await Promise.all([getSettings(), getProducts()]);
  const suggestions = products
    .filter((p) => p.is_featured || p.badges.includes("best_seller"))
    .sort((a, b) => b.sold_count - a.sold_count)
    .slice(0, 8)
    .map(toSummary);

  return (
    <html lang="id" className={jakarta.variable} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col font-sans">
        <StoreProvider value={{ settings, suggestions }}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer settings={settings} />
          <CartDrawer />
          <FloatingBars />
        </StoreProvider>
        <Analytics pixels={settings.pixels} />
      </body>
    </html>
  );
}

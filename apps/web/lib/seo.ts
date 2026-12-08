import type { Metadata } from "next";
import type { Faq, StoreSettings, Testimonial } from "@sfs/shared";
import { SITE_URL } from "@/lib/utils";

export const DEFAULT_OG_IMAGE = "/opengraph-image.jpg";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Absolute title (skip layout `%s | Brand` template). */
  absoluteTitle?: boolean;
  image?: string | null;
  type?: "website" | "article";
  keywords?: string[];
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
};

/** Metadata unik per halaman — canonical, OG, Twitter (Panduan SEO Google). */
export function pageMeta({
  title,
  description,
  path,
  absoluteTitle,
  image,
  type = "website",
  keywords,
  noIndex,
  publishedTime,
  modifiedTime,
  authors,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image || DEFAULT_OG_IMAGE;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: "id_ID",
      url,
      title,
      description,
      siteName: "Syauqi Fresh Seafood",
      images: [{ url: ogImage, alt: title }],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex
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
  };
}

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function breadcrumbJsonLd(items: { name: string; path?: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}

export function faqPageJsonLd(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function localBusinessJsonLd(settings: StoreSettings, testimonials?: Testimonial[]) {
  const ratings = (testimonials ?? []).map((t) => t.rating).filter((n) => n > 0);
  const avg =
    ratings.length > 0 ? Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10 : Number(settings.trust.rating.replace(",", ".")) || 4.9;
  const countMatch = settings.trust.customers.replace(/[^\d]/g, "");
  const ratingCount = Number(countMatch) || ratings.length || 50;

  return {
    "@type": "SeafoodStore",
    "@id": `${SITE_URL}/#business`,
    name: settings.store_name,
    alternateName: ["Syauqi Fresh", "Syauqi Fresh Seafood Muara Angke", "Seafood Muara Angke"],
    image: [`${SITE_URL}/brand/logo.png`, `${SITE_URL}/brand/icon.png`, `${SITE_URL}/img/hero-udang.webp`],
    logo: `${SITE_URL}/brand/logo.png`,
    url: SITE_URL,
    telephone: `+${settings.whatsapp}`,
    priceRange: "Rp",
    currenciesAccepted: "IDR",
    paymentAccepted: "Cash, Bank Transfer, E-Wallet",
    description:
      "Syauqi Fresh Seafood — supplier seafood dan ikan tawar segar dari TPI Muara Angke, Penjaringan, Jakarta Utara: udang vaname, ikan laut, nila, gurame, patin, kepiting bakau, cumi, kerang. Eceran & grosir, supply resto, kirim Jabodetabek.",
    knowsAbout: [
      "Seafood segar Jakarta",
      "Ikan tawar Muara Angke",
      "Udang vaname",
      "Kepiting bakau",
      "Supply resto seafood",
      "Grosir ikan Jabodetabek",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "TPI Muara Angke Blok A No. 67–70",
      addressLocality: "Penjaringan, Jakarta Utara",
      addressRegion: "DKI Jakarta",
      postalCode: "14450",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -6.1065,
      longitude: 106.7752,
    },
    hasMap: settings.maps_url,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: [
      { "@type": "City", name: "Jakarta" },
      { "@type": "City", name: "Bekasi" },
      { "@type": "City", name: "Depok" },
      { "@type": "City", name: "Tangerang" },
      { "@type": "City", name: "Bogor" },
    ],
    sameAs: Object.values(settings.socials).filter(Boolean),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: avg,
      bestRating: 5,
      worstRating: 1,
      ratingCount,
    },
  };
}

export function websiteJsonLd(settings: StoreSettings) {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: settings.store_name,
    description: settings.tagline,
    inLanguage: "id-ID",
    publisher: { "@id": `${SITE_URL}/#business` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/produk?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function itemListJsonLd(
  name: string,
  items: { name: string; url: string; image?: string | null; position: number }[],
) {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item) => ({
      "@type": "ListItem",
      position: item.position,
      url: item.url,
      name: item.name,
      ...(item.image ? { image: item.image } : {}),
    })),
  };
}

const CATEGORY_SEO: Record<string, { title: string; description: string; keywords: string[] }> = {
  ikan: {
    title: "Jual Ikan Laut Segar Jakarta — Kakap, Kerapu, Bawal | Syauqi Fresh",
    description:
      "Beli ikan laut segar dari TPI Muara Angke di Syauqi Fresh Seafood: kakap merah, kerapu, bawal, tongkol, kembung, selar. Harga per kg, siap dibersihkan, kirim Jabodetabek hari ini.",
    keywords: [
      "jual ikan laut jakarta",
      "ikan kakap segar muara angke",
      "ikan kerapu jakarta",
      "supplier ikan muara angke",
      "syauqi fresh seafood",
    ],
  },
  udang: {
    title: "Jual Udang & Lobster Segar Jakarta — Vaname, Windu | Syauqi Fresh",
    description:
      "Udang vaname, windu, tiger jumbo, dan lobster segar dari Muara Angke di Syauqi Fresh. Grosir & eceran, harga per kg, packing es dingin, kirim se-Jabodetabek.",
    keywords: [
      "jual udang vaname jakarta",
      "udang windu segar",
      "lobster jakarta muara angke",
      "grosir udang muara angke",
      "syauqi fresh seafood",
    ],
  },
  kepiting: {
    title: "Jual Kepiting Bakau & Rajungan Segar Jakarta | Syauqi Fresh",
    description:
      "Kepiting bakau hidup dan rajungan segar dari TPI Muara Angke — Syauqi Fresh Seafood. Cocok saus tiram & black pepper. Order via WhatsApp, kirim hari ini.",
    keywords: ["jual kepiting bakau jakarta", "kepiting hidup muara angke", "rajungan segar", "supplier kepiting jakarta"],
  },
  cumi: {
    title: "Jual Cumi & Sotong Segar Jakarta | Syauqi Fresh Seafood",
    description:
      "Cumi segar, cumi jumbo, dan sotong dari Muara Angke. Siap goreng tepung, bakar, atau tumis. Harga per kg, grosir resto tersedia di Syauqi Fresh.",
    keywords: ["jual cumi segar jakarta", "sotong segar muara angke", "cumi jumbo", "grosir cumi jakarta"],
  },
  kerang: {
    title: "Jual Kerang Hijau & Kerang Dara Segar Jakarta | Syauqi Fresh",
    description:
      "Kerang hijau dan kerang dara segar dari Muara Angke. Cocok rebus, saus padang, atau bakar. Kirim dingin se-Jabodetabek dari Syauqi Fresh Seafood.",
    keywords: ["jual kerang hijau jakarta", "kerang dara segar", "kerang muara angke", "syauqi fresh seafood"],
  },
};

export function categorySeo(slug: string) {
  return CATEGORY_SEO[slug] ?? null;
}

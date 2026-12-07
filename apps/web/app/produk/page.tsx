import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/catalog";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { getCategories, getProducts, getSettings } from "@/lib/data";
import { toSummary } from "@/lib/product";
import { absoluteUrl, breadcrumbJsonLd, categorySeo, itemListJsonLd, pageMeta } from "@/lib/seo";

export const revalidate = 300;

type Search = Promise<{ kategori?: string; q?: string; tipe?: string; urut?: string }>;

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const sp = await searchParams;
  const kategori = typeof sp.kategori === "string" ? sp.kategori : "";
  const categories = await getCategories();
  const cat = categories.find((c) => c.slug === kategori);
  const seo = kategori ? categorySeo(kategori) : null;

  if (cat && seo) {
    return pageMeta({
      title: seo.title,
      description: seo.description,
      path: `/produk?kategori=${cat.slug}`,
      keywords: seo.keywords,
      image: cat.image_url,
    });
  }

  if (cat) {
    return pageMeta({
      title: `Jual ${cat.name} Segar Jakarta — Katalog`,
      description:
        cat.description ??
        `Katalog ${cat.name} segar dari TPI Muara Angke. Harga per kg, grosir & eceran, kirim Jabodetabek.`,
      path: `/produk?kategori=${cat.slug}`,
      image: cat.image_url,
    });
  }

  return pageMeta({
    title: "Katalog Seafood & Ikan Tawar Segar",
    description:
      "Jual ikan laut, ikan tawar (nila, gurame, patin), udang, kepiting, cumi, dan kerang segar dari TPI Muara Angke. Harga per kg, grosir & eceran Jakarta.",
    path: "/produk",
    keywords: ["katalog seafood jakarta", "harga ikan per kg", "jual udang jakarta", "grosir seafood muara angke"],
  });
}

export default async function ProductsPage({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;
  const kategori = typeof sp.kategori === "string" ? sp.kategori : "";
  const [settings, categories, products] = await Promise.all([getSettings(), getCategories(), getProducts()]);
  const summaries = products.map(toSummary);
  const cat = categories.find((c) => c.slug === kategori);
  const listed = (kategori ? summaries.filter((p) => p.categorySlug === kategori) : summaries).slice(0, 24);

  const title = cat ? `Katalog ${cat.name} segar` : "Katalog seafood segar";
  const description = cat
    ? `${cat.description ?? cat.name} — ${listed.length} produk dari lelang TPI Muara Angke. Harga per kg.`
    : `${summaries.length} produk pilihan dari lelang TPI Muara Angke. Harga per kg — makin banyak makin murah.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbJsonLd([
        { name: "Beranda", path: "/" },
        { name: "Produk", path: "/produk" },
        ...(cat ? [{ name: cat.name, path: `/produk?kategori=${cat.slug}` }] : []),
      ]),
      itemListJsonLd(
        title,
        listed.map((p, i) => ({
          name: p.name,
          url: absoluteUrl(`/produk/${p.slug}`),
          image: p.image,
          position: i + 1,
        })),
      ),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ label: "Produk", href: cat ? "/produk" : undefined }, ...(cat ? [{ label: cat.name }] : [])]}
        title={title}
        description={description}
      />
      <div className="container-page pb-16">
        <Suspense fallback={<div className="h-96" />}>
          <Catalog products={summaries} categories={categories} showPrices={settings.show_prices} />
        </Suspense>
      </div>
    </>
  );
}

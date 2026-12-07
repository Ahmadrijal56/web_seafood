import type { Metadata } from "next";
import { BundleCard } from "@/components/bundle-card";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { GuaranteeBox } from "@/components/sections";
import { getBundles, getSettings } from "@/lib/data";
import { absoluteUrl, breadcrumbJsonLd, itemListJsonLd, pageMeta } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMeta({
  title: "Paket Hemat Seafood — Bundling Segar Jakarta",
  description:
    "Paket bundling seafood segar lebih hemat: Paket Bakar Keluarga, Paket Saus Padang, Paket Stok Kulkas. Langsung dari TPI Muara Angke, kirim Jabodetabek.",
  path: "/paket",
  keywords: ["paket seafood hemat", "bundling udang ikan", "paket bakar keluarga", "paket seafood jakarta"],
});

export default async function BundlesPage() {
  const [bundles, settings] = await Promise.all([getBundles(), getSettings()]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbJsonLd([
        { name: "Beranda", path: "/" },
        { name: "Paket Hemat", path: "/paket" },
      ]),
      itemListJsonLd(
        "Paket hemat seafood Syauqi Fresh",
        bundles.map((b, i) => ({
          name: b.name,
          url: absoluteUrl("/paket"),
          image: b.image_url,
          position: i + 1,
        })),
      ),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ label: "Paket Hemat" }]}
        title="Paket hemat, tinggal masak"
        description="Kombinasi seafood favorit yang sudah kami racik — lebih hemat dibanding beli satuan."
      />
      <div className="container-page pb-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {bundles.map((b) => (
            <BundleCard key={b.id} bundle={b} />
          ))}
        </div>
        <div className="mt-10">
          <GuaranteeBox settings={settings} />
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { getArticles } from "@/lib/data";
import { absoluteUrl, breadcrumbJsonLd, itemListJsonLd, pageMeta } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMeta({
  title: "Artikel, Resep & Berita Seafood",
  description:
    "Berita lapak Muara Angke, resep ikan tawar & seafood, tips beli udang/ikan segar di Jakarta dari Syauqi Fresh Seafood.",
  path: "/artikel",
  keywords: ["resep seafood", "tips beli ikan segar", "berita muara angke", "resep udang", "cara menyimpan seafood"],
});

export default async function ArtikelPage() {
  const articles = await getArticles();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbJsonLd([
        { name: "Beranda", path: "/" },
        { name: "Artikel", path: "/artikel" },
      ]),
      itemListJsonLd(
        "Artikel Syauqi Fresh Seafood",
        articles.slice(0, 30).map((a, i) => ({
          name: a.title,
          url: absoluteUrl(`/artikel/${a.slug}`),
          image: a.cover_image_url,
          position: i + 1,
        })),
      ),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ label: "Artikel & Berita" }]}
        title="Artikel, resep & tips seafood"
        description="Berita dari lapak, ide masak praktis, dan panduan menjaga kesegaran hasil laut."
      />
      <section className="container-page py-12 sm:py-16">
        {articles.length === 0 ? (
          <p className="rounded-2xl bg-ice px-6 py-12 text-center text-slate-500">Belum ada artikel. Cek lagi nanti ya.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, i) => (
              <ArticleCard key={article.id} article={article} priority={i < 3} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

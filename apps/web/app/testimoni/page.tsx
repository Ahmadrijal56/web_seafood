import type { Metadata } from "next";
import Image from "next/image";
import { InstagramIcon, TikTokIcon, YouTubeIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Stars, TestimonialCard } from "@/components/testimonials";
import { SectionHeading } from "@/components/ui";
import { VideoGrid } from "@/components/video-grid";
import { getProducts, getSettings, getTestimonials, getVideos } from "@/lib/data";
import { absoluteUrl, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMeta({
  title: "Testimoni & Galeri Seafood Muara Angke",
  description:
    "Testimoni pelanggan, video aktivitas lapak, dan foto asli seafood Syauqi Fresh Seafood di TPI Muara Angke. Rating tinggi dari pembeli rumah & resto.",
  path: "/testimoni",
  image: "/img/proses-tpi.webp",
  keywords: ["testimoni syauqi fresh", "review seafood jakarta", "galeri muara angke"],
});

export default async function TestimonialsPage() {
  const [settings, testimonials, videos, products] = await Promise.all([
    getSettings(),
    getTestimonials(),
    getVideos(),
    getProducts(),
  ]);
  const gallery = [
    { src: "/img/lapak-hidup.webp", alt: "Kolam ikan hidup di lapak Syauqi Fresh Seafood" },
    { src: "/img/proses-tpi.webp", alt: "Aktivitas lelang pagi di TPI Muara Angke" },
    { src: "/img/lapak-selar.webp", alt: "Selar kuning segar di lapak" },
    { src: "/img/proses-sortir.webp", alt: "Proses sortir dan timbang seafood" },
    ...products.flatMap((p) =>
      (p.product_images?.slice(0, 1) ?? []).map((i) => ({
        src: i.url,
        alt: `Foto produk ${p.name} Syauqi Fresh Seafood`,
      })),
    ),
  ].slice(0, 16);

  const ratings = testimonials.map((t) => t.rating).filter((n) => n > 0);
  const avg = ratings.length
    ? Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10
    : Number(settings.trust.rating.replace(",", ".")) || 4.9;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbJsonLd([
        { name: "Beranda", path: "/" },
        { name: "Testimoni", path: "/testimoni" },
      ]),
      {
        "@type": "CollectionPage",
        name: "Testimoni & Galeri Syauqi Fresh Seafood",
        url: absoluteUrl("/testimoni"),
        about: { "@id": `${absoluteUrl()}/#business` },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: avg,
          bestRating: 5,
          worstRating: 1,
          ratingCount: ratings.length || 50,
        },
      },
      ...videos.slice(0, 6).map((v) => ({
        "@type": "VideoObject",
        name: v.title ?? "Video Syauqi Fresh Seafood",
        description: v.title ?? "Aktivitas lapak seafood TPI Muara Angke",
        thumbnailUrl: v.thumbnail_url ? [v.thumbnail_url] : undefined,
        contentUrl: v.url,
        embedUrl: v.url,
        uploadDate: undefined,
        publisher: { "@id": `${absoluteUrl()}/#business` },
      })),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ label: "Testimoni & Galeri" }]}
        title="Bukti nyata, bukan janji"
        description="Testimoni pelanggan, video aktivitas, dan foto asli dari lapak kami."
      >
        <div className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
          <span className="text-3xl font-extrabold">{settings.trust.rating}</span>
          <span>
            <Stars rating={5} />
            <span className="text-xs text-brand-100/80">dari {settings.trust.customers} pelanggan</span>
          </span>
        </div>
      </PageHero>

      <section className="container-page py-12 sm:py-16">
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} t={t} />
          ))}
        </div>
      </section>

      {videos.length > 0 && (
        <section className="bg-ice py-12 sm:py-16">
          <div className="container-page">
            <SectionHeading eyebrow="Video" title="Dari channel Syauqi Fresh Seafood" />
            <VideoGrid videos={videos} featureFirst={false} />
          </div>
        </section>
      )}

      <section className="container-page py-12 sm:py-16">
        <SectionHeading
          eyebrow="Galeri"
          title="Foto asli lapak & produk"
          action={
            <div className="flex gap-2">
              {[
                { href: settings.socials.instagram, Icon: InstagramIcon, label: "Instagram" },
                { href: settings.socials.youtube, Icon: YouTubeIcon, label: "YouTube" },
                { href: settings.socials.tiktok, Icon: TikTokIcon, label: "TikTok" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-navy px-4 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  <Icon size={16} /> {label}
                </a>
              ))}
            </div>
          }
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {gallery.map((item, i) => (
            <div key={`${item.src}-${i}`} className={`relative overflow-hidden rounded-2xl bg-brand-50 ${i % 5 === 0 ? "row-span-2" : ""}`}>
              <div className={i % 5 === 0 ? "relative h-full min-h-64" : "relative aspect-square"}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

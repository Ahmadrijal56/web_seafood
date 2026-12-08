import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Syauqi Fresh Seafood",
    short_name: "Syauqi Fresh",
    description:
      "Seafood & ikan tawar segar dari TPI Muara Angke — eceran, grosir, supply resto. Kirim Jabodetabek.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A2A4A",
    theme_color: "#0A2A4A",
    lang: "id",
    icons: [
      { src: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { src: "/favicon.png", sizes: "96x96", type: "image/png" },
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}

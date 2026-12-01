import type { MetadataRoute } from "next";

// Manifest PWA: membuat ORBIT MATH bisa dipasang sebagai aplikasi (Android, laptop, iPhone).
// Di GitHub Pages situs berada di sub-path (mis. /orbit-math), jadi semua URL diberi awalan basePath.
export const dynamic = "force-static";

const base = process.env.STATIC_EXPORT === "true" ? process.env.PAGES_BASE_PATH ?? "/orbit-math" : "";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: `${base}/`,
    name: "ORBIT MATH — Belajar Keliling Lingkaran",
    short_name: "ORBIT MATH",
    description: "Jelajahi galaksi bersama BIMO sambil belajar Keliling Lingkaran (SMP kelas VIII).",
    lang: "id",
    dir: "ltr",
    start_url: `${base}/?source=app`,
    scope: `${base}/`,
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "portrait",
    background_color: "#07152F",
    theme_color: "#07152F",
    categories: ["education", "kids"],
    icons: [
      { src: `${base}/icon-192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: `${base}/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
      { src: `${base}/icon-maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Galaxy Map", short_name: "Galaxy", url: `${base}/galaxy`, icons: [{ src: `${base}/icon-192.png`, sizes: "192x192" }] },
      { name: "Training Zone", short_name: "Latihan", url: `${base}/training`, icons: [{ src: `${base}/icon-192.png`, sizes: "192x192" }] },
      { name: "Cosmic Playground", short_name: "Game", url: `${base}/playground`, icons: [{ src: `${base}/icon-192.png`, sizes: "192x192" }] },
    ],
  };
}

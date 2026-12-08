// © 2026 Riadh MNASRI. MIT License.
import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/brand";

// Lets phones install the course as an app, with its own icon.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: BRAND.fr.siteName,
    short_name: BRAND.pwa.shortName,
    description: BRAND.fr.tagline,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: BRAND.pwa.background,
    theme_color: BRAND.pwa.background,
    lang: "fr",
    categories: ["education", "developer"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

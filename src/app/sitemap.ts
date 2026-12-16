// © 2026 Riadh MNASRI. MIT License.
import type { MetadataRoute } from "next";
import { getModules, getProjects } from "@/lib/content";
import { LOCALES } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/modules",
    "/projects",
    "/exam",
    "/cheatsheets",
    "/news",
    "/glossary",
    ...getModules("fr").flatMap((m) => [`/modules/${m.slug}`, `/modules/${m.slug}/quiz`]),
    ...getProjects("fr").map((p) => `/projects/${p.slug}`),
  ];
  return paths.map((path) => ({
    url: `${SITE_URL}/fr${path}`,
    alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}${path}`])) },
    priority: path === "" ? 1 : path.startsWith("/modules/") && !path.endsWith("/quiz") ? 0.8 : 0.5,
  }));
}

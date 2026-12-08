// © 2026 Riadh MNASRI. MIT License.
import { ImageResponse } from "next/og";
import { getDictionary, isLocale, LOCALES } from "@/lib/i18n";
import { BRAND } from "@/lib/brand";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = BRAND.en.siteName;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(isLocale(lang) ? lang : "fr");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: BRAND.og.background, color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 26, height: 26, borderRadius: 13, background: BRAND.og.dots[0] }} />
            <div style={{ width: 26, height: 26, borderRadius: 13, background: BRAND.og.dots[1] }} />
            <div style={{ width: 26, height: 26, borderRadius: 13, background: BRAND.og.dots[2] }} />
          </div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>{t.siteName}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 78, fontWeight: 800, lineHeight: 1.05 }}>
            <span>{t.home.titleStart}&nbsp;</span>
            <span style={{ color: BRAND.og.highlight }}>{t.home.titleHighlight}</span>
          </div>
          <div style={{ fontSize: 30, color: "#b8c9dd", maxWidth: 980 }}>{t.tagline}</div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#ffc94a" }}>{t.home.kicker}</div>
      </div>
    ),
    size,
  );
}

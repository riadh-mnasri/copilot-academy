// © 2026 Riadh MNASRI. MIT License.
// Sends visitors without a locale in the URL to /fr or /en, from Accept-Language.
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (/^\/(fr|en)(\/|$)/.test(pathname)) return;
  const accept = request.headers.get("accept-language") ?? "";
  const first = accept.split(",")[0]?.trim().toLowerCase() ?? "";
  const locale = first.startsWith("fr") || !first.startsWith("en") ? "fr" : "en";
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|icon.svg|apple-icon.png|manifest.webmanifest|sw.js|icons/|robots.txt|sitemap.xml|opengraph-image).*)"],
};

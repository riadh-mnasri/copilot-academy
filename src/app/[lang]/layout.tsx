// © 2026 Riadh MNASRI. MIT License.
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FolderGit2, Search } from "lucide-react";
import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LangSwitch, NavLinks, ThemeToggle } from "@/components/header-controls";
import { getDictionary, isLocale, LOCALES } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { BRAND } from "@/lib/brand";
import { ServiceWorkerRegister } from "@/components/sw-register";

const jakarta = localFont({
  src: "../../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
});
const bricolage = localFont({
  src: "../../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
});
const jetbrains = localFont({
  src: "../../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: BRAND.pwa.background },
    { media: "(prefers-color-scheme: dark)", color: BRAND.pwa.backgroundDark },
  ],
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: { default: `${t.siteName} · ${t.home.title}`, template: `%s · ${t.siteName}` },
    description: t.tagline,
    metadataBase: new URL(SITE_URL),
    openGraph: { type: "website", siteName: t.siteName, locale: lang === "fr" ? "fr_FR" : "en_US" },
    twitter: { card: "summary_large_image" },
    alternates: { languages: { fr: "/fr", en: "/en" } },
    appleWebApp: { capable: true, title: BRAND.pwa.shortName, statusBarStyle: "default" },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const links = [
    { href: `/${lang}/modules`, label: t.nav.modules },
    { href: `/${lang}/projects`, label: t.nav.projects },
    { href: `/${lang}/exam`, label: t.nav.exam },
    { href: `/${lang}/cheatsheets`, label: t.nav.cheatsheets },
    { href: `/${lang}/news`, label: t.nav.news },
    { href: `/${lang}/glossary`, label: t.nav.glossary },
    { href: `/${lang}/progress`, label: t.nav.progress },
  ];
  return (
    <html lang={lang} suppressHydrationWarning className={`${jakarta.variable} ${bricolage.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen font-sans">
        <ServiceWorkerRegister />
        <ThemeProvider>
          <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-4">
              <Link href={`/${lang}`} className="group flex min-h-11 min-w-0 items-center gap-1.5 sm:gap-2.5">
                <Logo />
                <span className="font-display text-sm font-semibold leading-tight tracking-tight sm:whitespace-nowrap sm:text-lg">{t.siteName}</span>
              </Link>
              <NavLinks links={links} />
              <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                <Link href={`/${lang}/search`} aria-label={t.search.title} className="grid size-11 lg:size-9 place-items-center rounded-full border border-line text-muted transition hover:border-sky hover:text-sky">
                  <Search className="size-4" aria-hidden />
                </Link>
                <LangSwitch locale={lang} label={t.langSwitch} />
                <ThemeToggle />
                <NavLinks links={links} mobile />
              </div>
            </div>
          </header>
          <main className="relative z-10">{children}</main>
          <footer className="relative z-10 mt-14 border-t sm:mt-24 border-line">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
              <p>© 2026 Riadh MNASRI · {t.footer.disclaimer}</p>
              <a href={BRAND.repoUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-accent">
                <FolderGit2 className="size-4" aria-hidden /> {t.footer.code}
              </a>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}

function Logo() {
  // Three nodes in a loop: model, tool, result.
  return (
    <svg viewBox="0 0 32 32" className="size-7 shrink-0 sm:size-8 transition-transform duration-500 group-hover:rotate-[120deg]" aria-hidden>
      <rect width="32" height="32" rx="10" className="fill-ink" />
      <circle cx="16" cy="9.5" r="3.6" className="fill-accent" />
      <circle cx="9.5" cy="21" r="3.6" className="fill-teal" />
      <circle cx="22.5" cy="21" r="3.6" className="fill-sky" />
    </svg>
  );
}

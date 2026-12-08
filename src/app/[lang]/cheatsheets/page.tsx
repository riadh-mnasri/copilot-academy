// © 2026 Riadh MNASRI. MIT License.
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Prose } from "@/components/markdown";
import { getModule, getModules } from "@/lib/content";
import { getDictionary, isLocale } from "@/lib/i18n";
import { tone } from "@/lib/colors";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[lang]/cheatsheets">) {
  const { lang } = await params;
  return isLocale(lang) ? { title: getDictionary(lang).cheatsheets.title } : {};
}

export default async function CheatsheetsPage({ params }: PageProps<"/[lang]/cheatsheets">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const modules = getModules(lang).map((m) => getModule(lang, m.slug)!);
  return (
    <>
      <PageHeader kicker={t.nav.cheatsheets} title={t.cheatsheets.title} lead={t.cheatsheets.lead} />
      <div className="mx-auto max-w-6xl columns-1 gap-5 px-4 lg:columns-2">
        {modules.map((m) => (
          <section key={m.slug} id={m.slug} className={cn("relative mb-5 break-inside-avoid overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-sm")}>
            <span className={cn("absolute inset-y-0 left-0 w-1", tone(m.order).bar)} aria-hidden />
            <Link href={`/${lang}/modules/${m.slug}`} className="group flex items-baseline gap-3">
              <span className={cn("font-display text-2xl font-bold", tone(m.order).text)}>{String(m.order).padStart(2, "0")}</span>
              <h2 className="font-display text-xl font-semibold group-hover:text-accent">{m.title}</h2>
            </Link>
            <Prose className="prose-sm mt-3 [&_h2]:border-0 [&_h2]:text-base">{m.cheatsheet}</Prose>
          </section>
        ))}
      </div>
    </>
  );
}

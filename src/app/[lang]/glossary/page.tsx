// © 2026 Riadh MNASRI. MIT License.
import { notFound } from "next/navigation";
import { GlossaryList } from "@/components/glossary-list";
import { PageHeader } from "@/components/page-header";
import { getGlossary, getModules } from "@/lib/content";
import { getDictionary, isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/glossary">) {
  const { lang } = await params;
  return isLocale(lang) ? { title: getDictionary(lang).glossary.title } : {};
}

export default async function GlossaryPage({ params }: PageProps<"/[lang]/glossary">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const titles = Object.fromEntries(getModules(lang).map((m) => [m.slug, m.title]));
  return (
    <>
      <PageHeader kicker={t.nav.glossary} title={t.glossary.title} lead={t.glossary.lead} />
      <div className="mx-auto max-w-4xl px-4">
        <GlossaryList lang={lang} entries={getGlossary(lang)} moduleTitles={titles} labels={{ search: t.glossary.search, empty: t.glossary.empty }} />
      </div>
    </>
  );
}

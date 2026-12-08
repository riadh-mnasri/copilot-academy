// © 2026 Riadh MNASRI. MIT License.
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { SearchBox } from "@/components/search-box";
import { getSearchIndex } from "@/lib/content";
import { getDictionary, isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/search">) {
  const { lang } = await params;
  return isLocale(lang) ? { title: getDictionary(lang).search.title, robots: { index: false } } : {};
}

export default async function SearchPage({ params }: PageProps<"/[lang]/search">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <div className="mx-auto max-w-3xl [&>header]:px-4"><PageHeader kicker={t.search.kicker} title={t.search.title} /></div>
      <div className="mx-auto max-w-3xl px-4">
        <SearchBox entries={getSearchIndex(lang)} labels={{ ...t.search, cheatsheet: t.module.cheatsheet }} />
      </div>
    </>
  );
}

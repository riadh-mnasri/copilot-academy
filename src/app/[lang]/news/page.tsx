// © 2026 Riadh MNASRI. MIT License.
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Prose } from "@/components/markdown";
import { getNews } from "@/lib/content";
import { getDictionary, isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/news">) {
  const { lang } = await params;
  return isLocale(lang) ? { title: getDictionary(lang).news.title } : {};
}

export default async function NewsPage({ params }: PageProps<"/[lang]/news">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <PageHeader kicker={t.nav.news} title={t.news.title} lead={t.news.lead} />
      <article className="mx-auto max-w-3xl px-4 pb-16">
        <div className="rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-8">
          <Prose>{getNews(lang)}</Prose>
        </div>
      </article>
    </>
  );
}

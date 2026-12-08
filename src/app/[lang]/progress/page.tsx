// © 2026 Riadh MNASRI. MIT License.
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { ProgressDashboard } from "@/components/progress-ui";
import { getModules } from "@/lib/content";
import { getDictionary, isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/progress">) {
  const { lang } = await params;
  return isLocale(lang) ? { title: getDictionary(lang).progress.title } : {};
}

export default async function ProgressPage({ params }: PageProps<"/[lang]/progress">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <PageHeader kicker={t.nav.progress} title={t.progress.title} lead={t.progress.lead} />
      <div className="mx-auto max-w-4xl px-4">
        <ProgressDashboard
          lang={lang}
          modules={getModules(lang).map(({ slug, title, order }) => ({ slug, title, order }))}
          labels={{ ...t.progress, quiz: t.module.quiz, start: t.home.start }}
        />
      </div>
    </>
  );
}

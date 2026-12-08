// © 2026 Riadh MNASRI. MIT License.
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { QuizRunner } from "@/components/quiz-runner";
import { getAllQuestions, getModules } from "@/lib/content";
import { getDictionary, isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/exam">) {
  const { lang } = await params;
  return isLocale(lang) ? { title: getDictionary(lang).exam.title } : {};
}

export default async function ExamPage({ params }: PageProps<"/[lang]/exam">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const titles = Object.fromEntries(getModules(lang).map((m) => [m.slug, m.title]));
  return (
    <>
      <div className="mx-auto max-w-3xl [&>header]:px-4"><PageHeader kicker={t.nav.exam} title={t.exam.title} lead={t.exam.lead} /></div>
      <div className="mx-auto max-w-3xl px-4">
        <QuizRunner questions={getAllQuestions(lang)} storageKey="exam" count={40} t={t.quiz} startLabel={t.exam.start} intro={t.exam.lead} moduleTitles={titles} />
      </div>
    </>
  );
}

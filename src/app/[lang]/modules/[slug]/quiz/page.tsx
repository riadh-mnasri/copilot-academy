// © 2026 Riadh MNASRI. MIT License.
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { QuizRunner } from "@/components/quiz-runner";
import { getModule, getModules } from "@/lib/content";
import { getDictionary, isLocale, LOCALES } from "@/lib/i18n";

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => getModules(lang).map((m) => ({ lang, slug: m.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/modules/[slug]/quiz">) {
  const { lang, slug } = await params;
  const m = isLocale(lang) ? getModule(lang, slug) : undefined;
  return m ? { title: `Quiz · ${m.title}` } : {};
}

export default async function QuizPage({ params }: PageProps<"/[lang]/modules/[slug]/quiz">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const m = getModule(lang, slug);
  if (!m) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <div className="mx-auto max-w-3xl px-4 pt-10">
        <Link href={`/${lang}/modules/${slug}`} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-accent"><ArrowLeft className="size-4" aria-hidden />{m.title}</Link>
      </div>
      <div className="mx-auto max-w-3xl [&>header]:px-4">
        <PageHeader kicker={`${t.module.quiz} · ${String(m.order).padStart(2, "0")}`} title={m.title} />
      </div>
      <div className="mx-auto max-w-3xl px-4">
        <QuizRunner questions={m.quiz} storageKey={m.slug} t={t.quiz} startLabel={t.module.startQuiz} intro={`${m.quiz.length} questions · ${m.summary}`} reviewHref={`/${lang}/modules/${slug}`} />
      </div>
    </>
  );
}

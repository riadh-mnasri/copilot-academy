// © 2026 Riadh MNASRI. MIT License.
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Lightbulb, ListChecks, NotebookPen, Target } from "lucide-react";
import { Icon } from "@/components/icon";
import { ReadingContents } from "@/components/reading-contents";
import { LevelBadge } from "@/components/level-badge";
import { Markdown, Prose } from "@/components/markdown";
import { MarkReadButton } from "@/components/progress-ui";
import { getModule, getModules } from "@/lib/content";
import { getDictionary, isLocale, LOCALES } from "@/lib/i18n";
import { tone } from "@/lib/colors";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => getModules(lang).map((m) => ({ lang, slug: m.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/modules/[slug]">) {
  const { lang, slug } = await params;
  const m = isLocale(lang) ? getModule(lang, slug) : undefined;
  return m ? { title: m.title, description: m.summary } : {};
}

export default async function ModulePage({ params }: PageProps<"/[lang]/modules/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const m = getModule(lang, slug);
  if (!m) notFound();
  const t = getDictionary(lang);
  const all = getModules(lang);
  const prev = all.find((x) => x.order === m.order - 1);
  const next = all.find((x) => x.order === m.order + 1);
  const toc = [
    ...m.headings,
    { id: "exercises", text: t.module.exercises },
    { id: "cheatsheet", text: t.module.cheatsheet },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 sm:pt-10">
      <Link href={`/${lang}/modules`} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-accent"><ArrowLeft className="size-4" aria-hidden />{t.nav.modules}</Link>

      <header className="relative mt-4 grid gap-5 sm:mt-6 sm:gap-8 overflow-hidden rounded-[2rem] border border-line bg-surface p-4 shadow-sm sm:p-7 md:grid-cols-[1fr_auto] md:p-10">
        <span className={cn("absolute inset-x-0 top-0 h-1.5", tone(m.order).bar)} aria-hidden />
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className={cn("font-display text-4xl font-bold", tone(m.order).text)}>{String(m.order).padStart(2, "0")}</span>
            <span className={cn("grid size-10 place-items-center rounded-2xl", tone(m.order).solid)}><Icon name={m.icon} className="size-5" /></span>
            <LevelBadge level={m.level} label={t.module.level[m.level]} />
            <span className="inline-flex items-center gap-1 text-sm text-muted"><Clock className="size-4" aria-hidden />{m.minutes} {t.module.minutes}</span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">{m.title}</h1>
          <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">{m.summary}</p>
        </div>
        <div className={cn("rounded-2xl p-5 md:w-80", tone(m.order).soft)}>
          <p className="flex items-center gap-2 font-semibold"><Target className={cn("size-4", tone(m.order).text)} aria-hidden />{t.module.objectives}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {m.objectives.map((o) => (
              <li key={o} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden />{o}</li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mt-6 grid gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-10">
        <ReadingContents label={t.module.onThisPage} headings={toc} />
        <article className="min-w-0 lg:col-start-1 lg:row-start-1">
          <Prose>{m.lesson}</Prose>

          <section className="mt-12 rounded-3xl bg-gradient-to-br from-ink to-[#163150] p-4 text-white sm:p-7 shadow-xl md:p-9 dark:from-surface-2 dark:to-surface">
            <p className="flex items-center gap-2 font-display text-2xl font-semibold"><Lightbulb className="size-5 text-sun" aria-hidden />{t.module.takeaways}</p>
            <ul className="mt-4 space-y-3">
              {m.takeaways.map((k) => <li key={k} className="flex gap-3 leading-relaxed"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" />{k}</li>)}
            </ul>
          </section>

          <section id="exercises" className="mt-14 scroll-mt-24">
            <h2 className="flex items-center gap-2 font-display text-3xl font-semibold"><ListChecks className="size-6 text-sky" aria-hidden />{t.module.exercises}</h2>
            <div className="mt-6 space-y-5">
              {m.exercises.map((ex, i) => (
                <div key={ex.title} className="rounded-3xl border border-line bg-surface p-4 sm:p-6 shadow-sm">
                  <h3 className="font-display text-xl font-semibold"><span className="text-sky">{i + 1}.</span> {ex.title}</h3>
                  <div className="prose prose-academy mt-3 max-w-none dark:prose-invert"><Markdown>{ex.body}</Markdown></div>
                  {ex.hint && (
                    <details className="group mt-4 rounded-2xl bg-surface-2 px-4 py-3">
                      <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-muted">{t.module.hint}</summary>
                      <div className="prose prose-academy prose-sm mt-2 max-w-none dark:prose-invert"><Markdown>{ex.hint}</Markdown></div>
                    </details>
                  )}
                  <details className="group mt-3 rounded-2xl border border-teal/30 bg-teal-soft px-4 py-3">
                    <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-teal">{t.module.solution}</summary>
                    <div className="prose prose-academy mt-3 max-w-none dark:prose-invert"><Markdown>{ex.solution}</Markdown></div>
                  </details>
                </div>
              ))}
            </div>
          </section>

          <section id="cheatsheet" className="mt-14 scroll-mt-24 rounded-3xl border border-sun/30 bg-sun-soft/60 p-4 sm:p-7">
            <h2 className="flex items-center gap-2 font-display text-3xl font-semibold"><NotebookPen className="size-6 text-sun" aria-hidden />{t.module.cheatsheet}</h2>
            <Prose className="mt-4">{m.cheatsheet}</Prose>
          </section>

          <div className="mt-12 flex flex-wrap items-center gap-3 rounded-3xl border border-line bg-surface p-4 sm:p-6">
            <MarkReadButton slug={m.slug} labels={{ markRead: t.module.markRead, read: t.module.read }} />
            <Link href={`/${lang}/modules/${m.slug}/quiz`} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5">
              {t.module.quiz} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>

          <nav className="mt-8 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link href={`/${lang}/modules/${prev.slug}`} className="rounded-2xl border border-line p-4 transition hover:border-accent">
                <span className="text-xs text-muted">← {t.module.previous}</span>
                <span className="mt-1 block font-medium">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/${lang}/modules/${next.slug}`} className="rounded-2xl border border-line p-4 text-right transition hover:border-accent">
                <span className="text-xs text-muted">{t.module.next} →</span>
                <span className="mt-1 block font-medium">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>

      </div>
    </div>
  );
}

// © 2026 Riadh MNASRI. MIT License.
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpenCheck, Brain, Dumbbell, NotebookPen } from "lucide-react";
import { LoopDiagram } from "@/components/loop-diagram";
import { ModuleState } from "@/components/progress-ui";
import { getCourseStats, getModules } from "@/lib/content";
import { getDictionary, isLocale } from "@/lib/i18n";
import { tone } from "@/lib/colors";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";

const METHOD_ICONS = [Brain, BookOpenCheck, Dumbbell, NotebookPen];

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const modules = getModules(lang);
  const stats = getCourseStats(lang);
  const fr = lang === "fr";

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-10 pt-9 sm:gap-12 sm:pb-16 md:pt-20 lg:grid-cols-[1.15fr_1fr]">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal-soft px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-teal"><span className="size-1.5 animate-pulse rounded-full bg-teal" />{t.home.kicker}</p>
          <h1 className="mt-5 font-display text-4xl font-bold sm:text-5xl leading-[1.02] tracking-tight md:text-7xl">{t.home.titleStart}{" "}
            <span className="bg-gradient-to-r from-teal via-sky to-accent bg-clip-text text-transparent">{t.home.titleHighlight}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.home.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${lang}/modules/${modules[0]?.slug}`} className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:shadow-xl">
              {t.home.start} <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </Link>
            <Link href={`/${lang}/progress`} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 font-medium transition hover:border-ink">
              {t.home.resume}
            </Link>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6">
            {[
              [stats.modules, t.home.statsModules],
              [stats.questions, t.home.statsQuestions],
              [stats.exercises, t.home.statsExercises],
              [stats.projects, t.home.statsProjects],
            ].map(([n, label]) => (
              <div key={String(label)} className="flex items-baseline gap-2">
                <dt className="font-display text-3xl font-bold">{n}</dt>
                <dd className="text-sm text-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="animate-rise [animation-delay:150ms]">
          <LoopDiagram labels={fr
            ? { model: BRAND.agentLabel, tools: "Outils", call: "appel d'outil", result: "résultat", answer: "réponse", memory: "mémoire" }
            : { model: BRAND.agentLabel, tools: "Tools", call: "tool call", result: "result", answer: "answer", memory: "memory" }} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">{t.home.tocTitle}</h2>
          <p className="text-sm text-muted">{t.home.levels}</p>
        </div>
        <ol className="mt-8 divide-y divide-line rounded-3xl border border-line bg-surface/80 shadow-sm backdrop-blur">
          {modules.map((m) => (
            <li key={m.slug}>
              <Link href={`/${lang}/modules/${m.slug}`} className="group flex items-center gap-3 px-3 py-4 sm:gap-5 sm:px-5 transition hover:bg-surface-2 md:px-7">
                <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold tabular-nums", tone(m.order).soft, tone(m.order).text)}>{String(m.order).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1 wrap-anywhere">
                  <span className="block font-medium group-hover:text-accent">{m.title}</span>
                  <span className="mt-0.5 line-clamp-1 block text-sm text-muted">{m.summary}</span>
                </span>
                <ModuleState slug={m.slug} labels={{ read: t.module.read }} />
                <span className="hidden text-sm text-muted tabular-nums sm:block">{m.minutes} {t.module.minutes}</span>
                <ArrowRight className="size-4 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-accent" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">{t.home.methodTitle}</h2>
        <ol className="relative mt-10 grid gap-8 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-0.5 rounded-full bg-gradient-to-r from-teal via-accent via-60% to-sun md:block" aria-hidden />
          {t.home.method.map((step, i) => {
            const StepIcon = METHOD_ICONS[i]!;
            return (
              <li key={step.title} className="relative">
                <span className={cn("relative grid size-12 place-items-center rounded-2xl shadow-sm", tone(i + 1).solid)}>
                  <StepIcon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}

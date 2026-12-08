"use client";
// © 2026 Riadh MNASRI. MIT License.
import Link from "next/link";
import { BookCheck, Check, CircleDashed, RotateCcw, Trophy } from "lucide-react";
import { isPassed, markRead, resetProgress, useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export function ModuleState({ slug, labels }: { slug: string; labels: { read: string } }) {
  const progress = useProgress();
  const passed = isPassed(progress.quizzes[slug]);
  const read = progress.read.includes(slug);
  if (!read && !passed) return null;
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium", passed ? "bg-teal-soft text-teal" : "bg-surface-2 text-muted")}>
      {passed ? <Trophy className="size-3" aria-hidden /> : <Check className="size-3" aria-hidden />}
      {passed ? `${Math.round((progress.quizzes[slug]!.score / progress.quizzes[slug]!.total) * 100)} %` : labels.read}
    </span>
  );
}

export function MarkReadButton({ slug, labels }: { slug: string; labels: { markRead: string; read: string } }) {
  const progress = useProgress();
  const read = progress.read.includes(slug);
  return (
    <button
      type="button"
      onClick={() => markRead(slug)}
      disabled={read}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition",
        read ? "bg-teal-soft text-teal" : "bg-ink text-bg hover:-translate-y-0.5 hover:shadow-lg",
      )}
    >
      {read ? <BookCheck className="size-4" aria-hidden /> : <CircleDashed className="size-4" aria-hidden />}
      {read ? labels.read : labels.markRead}
    </button>
  );
}

interface DashboardProps {
  lang: string;
  modules: { slug: string; title: string; order: number }[];
  labels: {
    modulesRead: string; quizzesPassed: string; examBest: string; notYet: string; reset: string;
    emptyTitle: string; emptyText: string; level: string; levels: string[]; quiz: string; start: string;
  };
}

function Ring({ value, label, detail }: { value: number; label: string; detail: string }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-4 rounded-3xl border border-line bg-surface p-5 shadow-sm">
      <svg viewBox="0 0 80 80" className="size-20 -rotate-90" aria-hidden>
        <circle cx="40" cy="40" r={r} className="stroke-surface-2" strokeWidth="8" fill="none" />
        <circle cx="40" cy="40" r={r} className="stroke-accent transition-[stroke-dashoffset] duration-700" strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value)} />
      </svg>
      <div>
        <p className="font-display text-3xl font-semibold">{detail}</p>
        <p className="text-sm text-muted">{label}</p>
      </div>
    </div>
  );
}

export function ProgressDashboard({ lang, modules, labels }: DashboardProps) {
  const progress = useProgress();
  const read = modules.filter((m) => progress.read.includes(m.slug)).length;
  const passed = modules.filter((m) => isPassed(progress.quizzes[m.slug])).length;
  const exam = progress.quizzes.exam;
  const examRatio = exam ? exam.score / exam.total : 0;
  const score = (read / modules.length + passed / modules.length + examRatio) / 3;
  const level = labels.levels[Math.min(labels.levels.length - 1, Math.floor(score * labels.levels.length))]!;
  const empty = read === 0 && Object.keys(progress.quizzes).length === 0;

  if (empty) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-surface/70 px-6 py-16 text-center">
        <CircleDashed className="mx-auto size-10 text-accent" aria-hidden />
        <h2 className="mt-4 font-display text-2xl font-semibold">{labels.emptyTitle}</h2>
        <p className="mx-auto mt-2 max-w-md text-muted">{labels.emptyText}</p>
        <Link href={`/${lang}/modules/${modules[0]?.slug}`} className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white">{labels.start}</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
        <Ring value={read / modules.length} label={labels.modulesRead} detail={`${read}/${modules.length}`} />
        <Ring value={passed / modules.length} label={labels.quizzesPassed} detail={`${passed}/${modules.length}`} />
        <Ring value={examRatio} label={labels.examBest} detail={exam ? `${Math.round(examRatio * 100)} %` : "-"} />
      </div>
      <p className="text-lg">{labels.level} : <span className="font-display text-2xl font-semibold text-accent">{level}</span></p>
      <ul className="divide-y divide-line rounded-3xl border border-line bg-surface">
        {modules.map((m) => {
          const q = progress.quizzes[m.slug];
          return (
            <li key={m.slug} className="flex items-center gap-4 px-5 py-3">
              <span className="w-8 font-display text-lg text-accent tabular-nums">{String(m.order).padStart(2, "0")}</span>
              <Link href={`/${lang}/modules/${m.slug}`} className="flex-1 hover:text-accent">{m.title}</Link>
              {progress.read.includes(m.slug) && <Check className="size-4 text-teal" aria-label="read" />}
              <Link href={`/${lang}/modules/${m.slug}/quiz`} className={cn("min-w-20 rounded-full px-3 py-1 text-center text-xs font-medium", isPassed(q) ? "bg-teal-soft text-teal" : "bg-surface-2 text-muted")}>
                {q ? `${q.score}/${q.total}` : labels.quiz}
              </Link>
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => resetProgress()} className="inline-flex items-center gap-2 text-sm text-muted hover:text-rose-600">
        <RotateCcw className="size-4" aria-hidden /> {labels.reset}
      </button>
    </div>
  );
}

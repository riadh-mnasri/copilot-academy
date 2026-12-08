"use client";
// © 2026 Riadh MNASRI. MIT License.
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Play, RotateCcw, Trophy, XCircle } from "lucide-react";
import type { QuizQuestion } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";
import { PASS_RATIO, saveQuiz, useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

interface Props {
  questions: QuizQuestion[];
  storageKey: string;
  count?: number;
  t: Dictionary["quiz"];
  startLabel: string;
  intro: string;
  reviewHref?: string;
  moduleTitles?: Record<string, string>;
}

type Prepared = QuizQuestion & { order: number[] };

export function QuizRunner({ questions, storageKey, count, t, startLabel, intro, reviewHref, moduleTitles }: Props) {
  const progress = useProgress();
  const best = progress.quizzes[storageKey];
  // Randomness only after a click: the server render stays deterministic.
  const [deck, setDeck] = useState<Prepared[] | null>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const start = () => {
    const picked = shuffle(questions).slice(0, count ?? questions.length);
    setDeck(picked.map((q) => ({ ...q, order: shuffle(q.options.map((_, i) => i)) })));
    setIndex(0); setSelected(null); setChecked(false); setScore(0); setDone(false);
  };

  if (!deck) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-8 text-center shadow-sm">
        <p className="mx-auto max-w-lg text-muted">{intro}</p>
        {best && <p className="mt-4 text-sm"><Trophy className="mr-1 inline size-4 text-accent" aria-hidden />{t.best} : {best.score}/{best.total}</p>}
        <button type="button" onClick={start} className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5">
          <Play className="size-4" aria-hidden /> {startLabel}
        </button>
      </div>
    );
  }

  if (done) {
    const ratio = score / deck.length;
    const passed = ratio >= PASS_RATIO;
    return (
      <div className="rounded-3xl border border-line bg-surface p-8 text-center shadow-sm animate-rise">
        <p className="text-sm uppercase tracking-widest text-muted">{t.score}</p>
        <p className={cn("mt-2 font-display text-7xl font-semibold", passed ? "text-teal" : "text-accent")}>{Math.round(ratio * 100)} %</p>
        <p className="mt-1 text-muted">{score}/{deck.length}</p>
        <p className="mx-auto mt-4 max-w-md">{passed ? t.passed : t.failed}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={start} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg"><RotateCcw className="size-4" aria-hidden />{t.retry}</button>
          {reviewHref && <Link href={reviewHref} className="rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-ink">{t.review}</Link>}
        </div>
      </div>
    );
  }

  const q = deck[index]!;
  const isLast = index === deck.length - 1;
  const correct = selected === q.answer;

  const validate = () => {
    if (selected === null) return;
    setChecked(true);
    if (selected === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (isLast) {
      const finalScore = score;
      saveQuiz(storageKey, { score: finalScore, total: deck.length, date: new Date().toISOString() });
      setDone(true);
      return;
    }
    setIndex(index + 1); setSelected(null); setChecked(false);
  };

  return (
    <div className="rounded-3xl border border-line bg-surface p-6 shadow-sm md:p-8">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>{t.question} {index + 1} {t.of} {deck.length}</span>
        <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-xs">{t.difficulty[q.difficulty]}</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
        <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${(index / deck.length) * 100}%` }} />
      </div>
      {moduleTitles && <p className="mt-5 font-mono text-xs uppercase tracking-widest text-accent">{moduleTitles[q.moduleSlug]}</p>}
      <h2 className="mt-3 font-display text-2xl font-semibold leading-snug">{q.question}</h2>
      <div className="mt-6 grid gap-3" role="radiogroup">
        {q.order.map((optionIndex) => {
          const isSelected = selected === optionIndex;
          const isAnswer = optionIndex === q.answer;
          return (
            <button
              key={optionIndex}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={checked}
              onClick={() => setSelected(optionIndex)}
              className={cn(
                "rounded-2xl border px-4 py-3 text-left transition",
                !checked && (isSelected ? "border-accent bg-accent-soft" : "border-line hover:border-ink/40 hover:bg-surface-2"),
                checked && isAnswer && "border-teal bg-teal-soft",
                checked && isSelected && !isAnswer && "border-rose-500 bg-rose-500/10",
                checked && !isSelected && !isAnswer && "border-line opacity-60",
              )}
            >
              {q.options[optionIndex]}
            </button>
          );
        })}
      </div>
      {checked && (
        <div className={cn("mt-6 rounded-2xl border p-4 animate-rise", correct ? "border-teal/40 bg-teal-soft" : "border-rose-500/30 bg-rose-500/10")}>
          <p className="flex items-center gap-2 font-semibold">
            {correct ? <CheckCircle2 className="size-5 text-teal" aria-hidden /> : <XCircle className="size-5 text-rose-600" aria-hidden />}
            {correct ? t.correct : t.wrong}
          </p>
          <p className="mt-2 text-sm leading-relaxed">{q.explanation}</p>
        </div>
      )}
      <div className="mt-6 flex justify-end">
        {!checked ? (
          <button type="button" onClick={validate} disabled={selected === null} className="rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-bg transition disabled:opacity-40">{t.validate}</button>
        ) : (
          <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white">
            {isLast ? t.finish : t.next} <ArrowRight className="size-4" aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}

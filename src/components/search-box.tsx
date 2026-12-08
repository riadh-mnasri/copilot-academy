"use client";
// © 2026 Riadh MNASRI. MIT License.
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, FolderGit2, Search, SearchX, Tag } from "lucide-react";
import type { SearchEntry } from "@/lib/content";
import { cn } from "@/lib/utils";

const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const ICONS = { lesson: BookOpen, project: FolderGit2, glossary: Tag };

interface Labels { placeholder: string; empty: string; hint: string; results: string; cheatsheet: string; kinds: Record<SearchEntry["kind"], string> }

function snippet(text: string, words: string[]): string {
  const plain = normalize(text);
  const first = Math.min(...words.map((w) => plain.indexOf(w)).filter((i) => i >= 0));
  const start = Number.isFinite(first) ? Math.max(0, first - 70) : 0;
  return (start > 0 ? "… " : "") + text.slice(start, start + 220) + (start + 220 < text.length ? " …" : "");
}

function Highlight({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return <>{text}</>;
  const plain = normalize(text);
  const marks: [number, number][] = [];
  for (const w of words) {
    let i = plain.indexOf(w);
    while (i >= 0) { marks.push([i, i + w.length]); i = plain.indexOf(w, i + w.length); }
  }
  marks.sort((a, b) => a[0] - b[0]);
  const out: React.ReactNode[] = [];
  let cursor = 0;
  for (const [s, e] of marks) {
    if (s < cursor) continue;
    out.push(text.slice(cursor, s), <mark key={s} className="rounded bg-sun-soft px-0.5 text-ink">{text.slice(s, e)}</mark>);
    cursor = e;
  }
  out.push(text.slice(cursor));
  return <>{out}</>;
}

export function SearchBox({ entries, labels }: { entries: SearchEntry[]; labels: Labels }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => input.current?.focus(), []);

  const words = useMemo(() => normalize(query).split(/\s+/).filter((w) => w.length > 1), [query]);
  const results = useMemo(() => {
    if (!words.length) return [];
    return entries
      .map((e) => {
        const title = normalize(e.title), section = normalize(e.section), text = normalize(e.text);
        if (!words.every((w) => title.includes(w) || section.includes(w) || text.includes(w))) return null;
        const score = words.reduce((sum, w) => sum + (section.includes(w) ? 6 : 0) + (title.includes(w) ? 4 : 0) + Math.min(text.split(w).length - 1, 5), 0)
          + (e.kind === "glossary" ? 3 : 0);
        return { e, score };
      })
      .filter((r): r is { e: SearchEntry; score: number } => r !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 40);
  }, [entries, words]);

  return (
    <div>
      <label className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-5 py-4 shadow-sm focus-within:border-sky">
        <Search className="size-5 text-muted" aria-hidden />
        <input
          ref={input}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={labels.placeholder}
          className="w-full bg-transparent text-lg outline-none placeholder:text-muted"
        />
      </label>
      {!words.length && <p className="mt-6 text-center text-muted">{labels.hint}</p>}
      {words.length > 0 && results.length === 0 && (
        <div className="mt-6 rounded-3xl border border-dashed border-line px-6 py-12 text-center text-muted">
          <SearchX className="mx-auto size-8" aria-hidden />
          <p className="mt-3">{labels.empty}</p>
        </div>
      )}
      {results.length > 0 && (
        <>
          <p className="mt-6 text-sm text-muted">{results.length} {labels.results}</p>
          <ul className="mt-3 space-y-3">
            {results.map(({ e }) => {
              const KindIcon = ICONS[e.kind];
              return (
                <li key={e.href + e.section + e.title}>
                  <Link href={e.href} className="group block rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-sky/60 hover:shadow-lg">
                    <p className="flex items-center gap-2 text-xs text-muted">
                      <KindIcon className={cn("size-3.5", e.kind === "lesson" ? "text-teal" : e.kind === "project" ? "text-accent" : "text-sun")} aria-hidden />
                      {labels.kinds[e.kind]} · {e.kind === "glossary" ? "" : e.title}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold group-hover:text-sky">
                      <Highlight text={e.kind === "glossary" ? e.title : e.section === "cheatsheet" ? labels.cheatsheet : e.section || e.title} words={words} />
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted"><Highlight text={snippet(e.text, words)} words={words} /></p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}

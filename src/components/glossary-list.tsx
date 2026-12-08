"use client";
// © 2026 Riadh MNASRI. MIT License.
import Link from "next/link";
import { useState } from "react";
import { Search, SearchX } from "lucide-react";
import type { GlossaryEntry } from "@/lib/content";
import { cn } from "@/lib/utils";

const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function GlossaryList({ lang, entries, moduleTitles, labels }: {
  lang: string; entries: GlossaryEntry[]; moduleTitles: Record<string, string>; labels: { search: string; empty: string };
}) {
  const [query, setQuery] = useState("");
  const q = normalize(query.trim());
  const matches = (e: GlossaryEntry) => !q || normalize(`${e.term} ${e.definition}`).includes(q);
  const visible = entries.filter(matches).length;
  return (
    <>
      <label className="sticky top-20 z-10 flex items-center gap-3 rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-sm backdrop-blur focus-within:border-accent">
        <Search className="size-5 text-muted" aria-hidden />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={labels.search} className="w-full bg-transparent outline-none placeholder:text-muted" />
        <span className="text-xs tabular-nums text-muted">{visible}/{entries.length}</span>
      </label>
      {/* Every entry stays in the DOM: filtering only hides, so the glossary stays indexable. */}
      <dl className="mt-6 divide-y divide-line rounded-3xl border border-line bg-surface">
        {entries.map((e) => (
          <div key={e.term} className={cn("grid gap-1 px-6 py-4 md:grid-cols-[14rem_1fr] md:gap-6", !matches(e) && "hidden")}>
            <dt className="font-display text-lg font-semibold">{e.term}</dt>
            <dd className="min-w-0 break-words text-muted">
              {e.definition}
              {e.module && moduleTitles[e.module] && (
                <Link href={`/${lang}/modules/${e.module}`} className="ml-2 inline-block py-3 -my-3 text-sm text-accent hover:underline">→ {moduleTitles[e.module]}</Link>
              )}
            </dd>
          </div>
        ))}
      </dl>
      {visible === 0 && (
        <div className="mt-6 rounded-3xl border border-dashed border-line px-6 py-12 text-center text-muted">
          <SearchX className="mx-auto size-8" aria-hidden />
          <p className="mt-3">{labels.empty}</p>
        </div>
      )}
    </>
  );
}

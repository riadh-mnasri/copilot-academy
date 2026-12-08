// © 2026 Riadh MNASRI. MIT License.
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FolderGit2 } from "lucide-react";
import { ReadingContents } from "@/components/reading-contents";
import { LevelBadge } from "@/components/level-badge";
import { Prose } from "@/components/markdown";
import { getModules, getProject, getProjects } from "@/lib/content";
import { tone } from "@/lib/colors";
import { cn } from "@/lib/utils";
import { getDictionary, isLocale, LOCALES } from "@/lib/i18n";

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => getProjects(lang).map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const p = isLocale(lang) ? getProject(lang, slug) : undefined;
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const p = getProject(lang, slug);
  if (!p) notFound();
  const t = getDictionary(lang);
  const modules = getModules(lang).filter((m) => p.modules.includes(m.slug));
  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 sm:pt-10">
      <Link href={`/${lang}/projects`} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-accent"><ArrowLeft className="size-4" aria-hidden />{t.projects.title}</Link>
      <header className="mt-4 rounded-[2rem] sm:mt-6 border border-line bg-surface p-4 shadow-sm sm:p-8 md:p-10">
        <div className="flex items-center gap-3"><span className={cn("font-display text-4xl font-bold", tone(p.order).text)}>{String(p.order).padStart(2, "0")}</span><LevelBadge level={p.level} label={t.module.level[p.level]} /></div>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">{p.title}</h1>
        <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">{p.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {modules.map((m) => <Link key={m.slug} href={`/${lang}/modules/${m.slug}`} className="inline-flex min-h-11 items-center rounded-full bg-surface-2 px-3 py-1 text-xs hover:text-accent">{String(m.order).padStart(2, "0")} · {m.title}</Link>)}
          <a href={p.code} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs text-bg"><FolderGit2 className="size-3.5" aria-hidden />{t.projects.code}</a>
        </div>
      </header>
      <div className="mt-6 grid gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-10">
        <ReadingContents label={t.module.onThisPage} headings={p.headings} />
        <article className="min-w-0 lg:col-start-1 lg:row-start-1"><Prose>{p.body}</Prose></article>
      </div>
    </div>
  );
}

// © 2026 Riadh MNASRI. MIT License.
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { LevelBadge } from "@/components/level-badge";
import { PageHeader } from "@/components/page-header";
import { getProjects } from "@/lib/content";
import { tone } from "@/lib/colors";
import { cn } from "@/lib/utils";
import { getDictionary, isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  return isLocale(lang) ? { title: getDictionary(lang).projects.title } : {};
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <PageHeader kicker={t.nav.projects} title={t.projects.title} lead={t.projects.lead} />
      <ol className="mx-auto max-w-6xl space-y-5 px-4">
        {getProjects(lang).map((p) => (
          <li key={p.slug}>
            <Link href={`/${lang}/projects/${p.slug}`} className="group grid gap-6 rounded-3xl border border-line bg-surface p-7 shadow-sm transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-xl md:grid-cols-[auto_1fr_auto] md:items-center">
              <span className={cn("font-display text-6xl font-bold", tone(p.order).text)}>{String(p.order).padStart(2, "0")}</span>
              <span>
                <span className="flex items-center gap-3"><LevelBadge level={p.level} label={t.module.level[p.level]} /><span className="text-xs text-muted">{p.steps} {t.projects.steps}</span></span>
                <span className="mt-3 block font-display text-2xl font-semibold group-hover:text-accent">{p.title}</span>
                <span className="mt-2 block text-muted">{p.summary}</span>
              </span>
              <ArrowRight className="size-6 text-muted transition group-hover:translate-x-1 group-hover:text-accent" aria-hidden />
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}

// © 2026 Riadh MNASRI. MIT License.
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { Icon } from "@/components/icon";
import { LevelBadge } from "@/components/level-badge";
import { PageHeader } from "@/components/page-header";
import { ModuleState } from "@/components/progress-ui";
import { getModules } from "@/lib/content";
import { getDictionary, isLocale } from "@/lib/i18n";
import { tone } from "@/lib/colors";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[lang]/modules">) {
  const { lang } = await params;
  return isLocale(lang) ? { title: getDictionary(lang).nav.modules } : {};
}

export default async function ModulesPage({ params }: PageProps<"/[lang]/modules">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const modules = getModules(lang);
  return (
    <>
      <PageHeader kicker={t.home.kicker} title={t.nav.modules} lead={t.home.lead} />
      <div className="mx-auto grid max-w-6xl gap-5 px-4 md:grid-cols-2">
        {modules.map((m) => (
          <Link key={m.slug} href={`/${lang}/modules/${m.slug}`} className={cn("group relative overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl", tone(m.order).ring)}>
            <span className={cn("absolute inset-x-0 top-0 h-1", tone(m.order).bar)} aria-hidden />
            <span className="pointer-events-none absolute -right-3 -top-6 font-display text-[7rem] font-semibold leading-none text-surface-2 transition group-hover:opacity-80" aria-hidden>{String(m.order).padStart(2, "0")}</span>
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className={cn("grid size-11 place-items-center rounded-2xl", tone(m.order).solid)}><Icon name={m.icon} className="size-5" /></span>
                <LevelBadge level={m.level} label={t.module.level[m.level]} />
                <span className="inline-flex items-center gap-1 text-xs text-muted"><Clock className="size-3.5" aria-hidden />{m.minutes} {t.module.minutes}</span>
                <span className="ml-auto"><ModuleState slug={m.slug} labels={{ read: t.module.read }} /></span>
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold ">{m.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{m.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

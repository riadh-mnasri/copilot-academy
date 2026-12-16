// © 2026 Riadh MNASRI. MIT License.
// Reads the course content from /content at build time (server only).
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import type { Locale } from "./i18n";

const ROOT = path.join(process.cwd(), "content");

export type Level = "beginner" | "intermediate" | "advanced";
export type Difficulty = "easy" | "medium" | "hard";

export interface QuizQuestion {
  id: string;
  moduleSlug: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  difficulty: Difficulty;
}

export interface Exercise {
  title: string;
  body: string;
  hint?: string;
  solution: string;
}

export interface ModuleMeta {
  slug: string;
  order: number;
  icon: string;
  level: Level;
  minutes: number;
  title: string;
  summary: string;
  objectives: string[];
  takeaways: string[];
}

export interface Module extends ModuleMeta {
  lesson: string;
  headings: { id: string; text: string }[];
  exercises: Exercise[];
  cheatsheet: string;
  quiz: QuizQuestion[];
}

export interface ProjectMeta {
  slug: string;
  order: number;
  level: Level;
  title: string;
  summary: string;
  modules: string[];
  code: string;
  steps: number;
}

function read(file: string): string {
  return fs.readFileSync(file, "utf8");
}

function moduleDirs(): string[] {
  const dir = path.join(ROOT, "modules");
  return fs.readdirSync(dir).filter((d) => fs.statSync(path.join(dir, d)).isDirectory()).sort();
}

function headingsOf(markdown: string) {
  // Same slugger as rehype-slug, so the table of contents matches the heading ids.
  const slugger = new GithubSlugger();
  return [...markdown.matchAll(/^## (.+)$/gm)].map((m) => {
    const text = m[1]!.replace(/[`*_]/g, "").trim();
    return { id: slugger.slug(text), text };
  });
}

function parseExercises(markdown: string): Exercise[] {
  return markdown
    .split(/^## /m)
    .slice(1)
    .map((block) => {
      const [titleLine, ...rest] = block.split("\n");
      const [beforeSolution, solution = ""] = rest.join("\n").split("<!-- solution -->");
      const [body, hint] = beforeSolution!.split("<!-- hint -->");
      return { title: titleLine!.trim(), body: body!.trim(), hint: hint?.trim() || undefined, solution: solution.trim() };
    });
}

function loadModuleMeta(dir: string, locale: Locale): ModuleMeta {
  const { data } = matter(read(path.join(ROOT, "modules", dir, `lesson.${locale}.md`)));
  const order = Number(dir.slice(0, 2));
  return {
    slug: dir.slice(3),
    order,
    icon: data.icon,
    level: data.level,
    minutes: data.minutes,
    title: data.title,
    summary: data.summary,
    objectives: data.objectives ?? [],
    takeaways: data.takeaways ?? [],
  };
}

export function getModules(locale: Locale): ModuleMeta[] {
  return moduleDirs().map((dir) => loadModuleMeta(dir, locale));
}

export function getModule(locale: Locale, slug: string): Module | undefined {
  const dir = moduleDirs().find((d) => d.slice(3) === slug);
  if (!dir) return undefined;
  const base = path.join(ROOT, "modules", dir);
  const lesson = matter(read(path.join(base, `lesson.${locale}.md`))).content;
  const quizRaw = JSON.parse(read(path.join(base, `quiz.${locale}.json`))) as Omit<QuizQuestion, "id" | "moduleSlug">[];
  return {
    ...loadModuleMeta(dir, locale),
    lesson,
    headings: headingsOf(lesson),
    exercises: parseExercises(read(path.join(base, `exercises.${locale}.md`))),
    cheatsheet: read(path.join(base, `cheatsheet.${locale}.md`)),
    quiz: quizRaw.map((q, i) => ({ ...q, id: `${slug}-${i + 1}`, moduleSlug: slug })),
  };
}

export function getAllQuestions(locale: Locale): QuizQuestion[] {
  return getModules(locale).flatMap((m) => getModule(locale, m.slug)!.quiz);
}

export function getCourseStats(locale: Locale) {
  const modules = getModules(locale).map((m) => getModule(locale, m.slug)!);
  return {
    modules: modules.length,
    questions: modules.reduce((n, m) => n + m.quiz.length, 0),
    exercises: modules.reduce((n, m) => n + m.exercises.length, 0),
    projects: getProjects(locale).length,
  };
}

function projectDirs(): string[] {
  const dir = path.join(ROOT, "projects");
  return fs.readdirSync(dir).filter((d) => fs.statSync(path.join(dir, d)).isDirectory()).sort();
}

export function getProjects(locale: Locale): ProjectMeta[] {
  return projectDirs().map((dir) => {
    const { data, content } = matter(read(path.join(ROOT, "projects", dir, `${locale}.md`)));
    return {
      slug: dir.slice(3),
      order: Number(dir.slice(0, 2)),
      level: data.level,
      title: data.title,
      summary: data.summary,
      modules: data.modules ?? [],
      code: data.code,
      steps: (content.match(/^## (Étape|Step) /gm) ?? []).length,
    };
  });
}

export function getProject(locale: Locale, slug: string) {
  const dir = projectDirs().find((d) => d.slice(3) === slug);
  if (!dir) return undefined;
  const { content } = matter(read(path.join(ROOT, "projects", dir, `${locale}.md`)));
  const meta = getProjects(locale).find((p) => p.slug === slug)!;
  return { ...meta, body: content, headings: headingsOf(content) };
}

export interface GlossaryEntry { term: string; definition: string; module?: string }

export function getGlossary(locale: Locale): GlossaryEntry[] {
  const entries = JSON.parse(read(path.join(ROOT, `glossary.${locale}.json`))) as GlossaryEntry[];
  return entries.sort((a, b) => a.term.localeCompare(b.term, locale));
}

export interface SearchEntry {
  kind: "lesson" | "project" | "glossary";
  href: string;
  title: string;
  section: string;
  text: string;
}

function plainText(markdown: string): string {
  return markdown
    .replace(/```mermaid[\s\S]*?```/g, " ")
    .replace(/```\w*\n?/g, " ")
    .replace(/^> \[!\w+\]\s*/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_|#]/g, " ")
    .replace(/-{3,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sections(markdown: string): { id: string; heading: string; body: string }[] {
  const slugger = new GithubSlugger();
  const parts = markdown.split(/^## /m);
  const out = parts.slice(1).map((part) => {
    const [heading, ...rest] = part.split("\n");
    const text = heading!.replace(/[`*_]/g, "").trim();
    return { id: slugger.slug(text), heading: text, body: rest.join("\n") };
  });
  if (parts[0]!.trim()) out.unshift({ id: "", heading: "", body: parts[0]! });
  return out;
}

/** Everything searchable, one entry per lesson section, project step and glossary term. */
export function getSearchIndex(locale: Locale): SearchEntry[] {
  const entries: SearchEntry[] = [];
  for (const meta of getModules(locale)) {
    const m = getModule(locale, meta.slug)!;
    const title = `${String(m.order).padStart(2, "0")} · ${m.title}`;
    const base = `/${locale}/modules/${m.slug}`;
    entries.push({ kind: "lesson", href: base, title, section: m.summary, text: plainText([...m.objectives, ...m.takeaways].join(" ")) });
    for (const s of sections(m.lesson)) {
      entries.push({ kind: "lesson", href: s.id ? `${base}#${s.id}` : base, title, section: s.heading, text: plainText(s.body).slice(0, 1500) });
    }
    entries.push({ kind: "lesson", href: `${base}#cheatsheet`, title, section: "cheatsheet", text: plainText(m.cheatsheet) });
  }
  for (const p of getProjects(locale)) {
    const project = getProject(locale, p.slug)!;
    for (const s of sections(project.body)) {
      entries.push({ kind: "project", href: `/${locale}/projects/${p.slug}${s.id ? `#${s.id}` : ""}`, title: p.title, section: s.heading, text: plainText(s.body).slice(0, 1200) });
    }
  }
  for (const g of getGlossary(locale)) {
    entries.push({ kind: "glossary", href: `/${locale}/glossary`, title: g.term, section: "", text: g.definition });
  }
  return entries;
}

export function getNews(locale: Locale): string {
  const file = path.join(ROOT, `news.${locale}.md`);
  return fs.existsSync(file) ? read(file) : "";
}

// © 2026 Riadh MNASRI. MIT License.
// Content integrity: every module, quiz, exercise, project and glossary entry is
// complete and consistent in both languages, and every internal link resolves.
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getGlossary, getModule, getModules, getProject, getProjects } from "@/lib/content";
import { LOCALES } from "@/lib/i18n";

const ROOT = path.join(process.cwd(), "content");
const modules = getModules("fr");
const slugs = new Set(modules.map((m) => m.slug));
const projectSlugs = new Set(getProjects("fr").map((p) => p.slug));
const FILES = ["lesson", "exercises", "cheatsheet"].flatMap((f) => LOCALES.map((l) => `${f}.${l}.md`)).concat(LOCALES.map((l) => `quiz.${l}.json`));

function allMarkdown(): { file: string; text: string }[] {
  const out: { file: string; text: string }[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(md|json)$/.test(entry.name)) out.push({ file: path.relative(ROOT, full), text: fs.readFileSync(full, "utf8") });
    }
  };
  walk(ROOT);
  return out;
}

describe("modules", () => {
  it("are numbered without gaps", () => {
    // Given / When
    const orders = modules.map((m) => m.order);
    // Then
    expect(orders).toEqual(orders.map((_, i) => i + 1));
  });

  it.each(modules.map((m) => [m.slug]))("%s has every file in both languages", (slug) => {
    const dir = fs.readdirSync(path.join(ROOT, "modules")).find((d) => d.slice(3) === slug)!;
    for (const file of FILES) expect(fs.existsSync(path.join(ROOT, "modules", dir, file)), file).toBe(true);
  });

  it.each(modules.map((m) => [m.slug]))("%s is complete and parallel in fr and en", (slug) => {
    const [fr, en] = LOCALES.map((l) => getModule(l, slug)!);
    for (const m of [fr!, en!]) {
      expect(m.title && m.summary && m.icon, `${m.slug} meta`).toBeTruthy();
      expect(m.objectives.length).toBeGreaterThanOrEqual(3);
      expect(m.takeaways.length).toBeGreaterThanOrEqual(3);
      expect(m.headings.length).toBeGreaterThanOrEqual(3);
      expect(m.cheatsheet.trim().length).toBeGreaterThan(100);
      expect(m.exercises.length).toBeGreaterThanOrEqual(2);
      for (const ex of m.exercises) expect(ex.solution.length, ex.title).toBeGreaterThan(30);
    }
    expect(en!.quiz.length).toBe(fr!.quiz.length);
    expect(en!.exercises.length).toBe(fr!.exercises.length);
    expect(en!.headings.length).toBe(fr!.headings.length);
    expect(en!.objectives.length).toBe(fr!.objectives.length);
  });

  it.each(modules.map((m) => [m.slug]))("%s quiz questions are valid", (slug) => {
    for (const locale of LOCALES) {
      const quiz = getModule(locale, slug)!.quiz;
      expect(quiz.length).toBeGreaterThanOrEqual(6);
      for (const q of quiz) {
        expect(q.options.length, q.question).toBe(4);
        expect(new Set(q.options).size, q.question).toBe(4);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(q.options.length);
        expect(["easy", "medium", "hard"]).toContain(q.difficulty);
        expect(q.explanation.length).toBeGreaterThan(20);
      }
      // The correct answer must not always sit at the same position.
      expect(new Set(quiz.map((q) => q.answer)).size).toBeGreaterThan(1);
    }
  });
});

describe("projects and glossary", () => {
  it("projects exist in both languages and reference real modules", () => {
    for (const locale of LOCALES) {
      for (const p of getProjects(locale)) {
        expect(p.steps).toBeGreaterThanOrEqual(4);
        for (const m of p.modules) expect(slugs.has(m), `${p.slug} -> ${m}`).toBe(true);
        expect(getProject(locale, p.slug)!.body.length).toBeGreaterThan(500);
      }
    }
    expect(getProjects("en").map((p) => p.slug)).toEqual(getProjects("fr").map((p) => p.slug));
  });

  it("glossary entries are parallel and point to real modules", () => {
    const [fr, en] = LOCALES.map((l) => getGlossary(l));
    expect(en!.length).toBe(fr!.length);
    for (const entry of [...fr!, ...en!]) {
      expect(entry.definition.length).toBeGreaterThan(20);
      if (entry.module) expect(slugs.has(entry.module), entry.term).toBe(true);
    }
  });
});

describe("text quality", () => {
  const docs = allMarkdown();

  it("internal links point to existing pages", () => {
    const broken: string[] = [];
    for (const { file, text } of docs) {
      for (const [, , kind, slug] of text.matchAll(/\]\(\/(fr|en)\/(modules|projects)\/([a-z0-9-]+)/g)) {
        const ok = kind === "modules" ? slugs.has(slug!) : projectSlugs.has(slug!);
        if (!ok) broken.push(`${file}: ${kind}/${slug}`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("module numbers mentioned in the text exist", () => {
    const wrong: string[] = [];
    for (const { file, text } of docs) {
      for (const [, n] of text.matchAll(/\bmodules? (\d\d)\b/g)) if (Number(n) < 1 || Number(n) > modules.length) wrong.push(`${file}: ${n}`);
    }
    expect(wrong).toEqual([]);
  });

  it("contains no em dash", () => {
    const withDash = docs.filter((d) => d.text.includes("—")).map((d) => d.file);
    expect(withDash).toEqual([]);
  });

  it("callouts use a known kind", () => {
    const unknown: string[] = [];
    for (const { file, text } of docs) {
      for (const [, kind] of text.matchAll(/^> \[!(\w+)\]/gm)) if (!["INTUITION", "TIP", "WARNING", "EXAMPLE", "KEY"].includes(kind!)) unknown.push(`${file}: ${kind}`);
    }
    expect(unknown).toEqual([]);
  });
});

describe("search index", () => {
  it("covers every lesson section and finds key terms in both languages", async () => {
    const { getSearchIndex } = await import("@/lib/content");
    for (const locale of LOCALES) {
      // Given the index of one language
      const index = getSearchIndex(locale);
      // Then every module heading is indexed with a working anchor
      for (const m of modules) {
        const headings = getModule(locale, m.slug)!.headings;
        for (const h of headings) expect(index.some((e) => e.href.endsWith(`/modules/${m.slug}#${h.id}`)), `${m.slug}#${h.id}`).toBe(true);
      }
      // And core terms are findable
      for (const term of ["MCP", "applyTo", "AGENTS.md"]) {
        expect(index.some((e) => `${e.section} ${e.text}`.toLowerCase().includes(term.toLowerCase())), term).toBe(true);
      }
    }
  });
});

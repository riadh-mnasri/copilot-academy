// © 2026 Riadh MNASRI. MIT License.
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import { AlertTriangle, BookOpen, Lightbulb, Sparkles, Target } from "lucide-react";
import { Mermaid } from "./mermaid";
import { cn } from "@/lib/utils";

const CALLOUTS = {
  intuition: { icon: Sparkles, className: "border-sky/30 bg-sky-soft", tone: "text-sky" },
  tip: { icon: Lightbulb, className: "border-sun/30 bg-sun-soft", tone: "text-sun" },
  warning: { icon: AlertTriangle, className: "border-accent/30 bg-accent-soft", tone: "text-accent" },
  example: { icon: BookOpen, className: "border-teal/30 bg-teal-soft", tone: "text-teal" },
  key: { icon: Target, className: "border-ink/20 bg-surface shadow-sm", tone: "text-ink" },
} as const;

/**
 * GitHub-style callouts ("> [!TIP] Title") become fenced blocks that the code
 * renderer turns into styled asides. A 4-tilde fence lets callouts contain code.
 */
function preprocess(markdown: string): string {
  const lines = markdown.split("\n");
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const start = lines[i]!.match(/^> \[!(\w+)\]\s*(.*)$/);
    if (!start) { out.push(lines[i]!); continue; }
    const body: string[] = [];
    while (i + 1 < lines.length && lines[i + 1]!.startsWith(">")) body.push(lines[++i]!.replace(/^> ?/, ""));
    out.push(`~~~~callout-${start[1]!.toLowerCase()} ${start[2]}`, ...body, "~~~~");
  }
  return out.join("\n");
}

function Callout({ kind, title, children }: { kind: string; title: string; children: string }) {
  const style = CALLOUTS[kind as keyof typeof CALLOUTS] ?? CALLOUTS.tip;
  const IconComponent = style.icon;
  return (
    <aside className={cn("not-prose my-6 rounded-2xl border border-l-4 p-3 sm:p-5", style.className)}>
      {title && (
        <p className={cn("mb-2 flex items-center gap-2 font-semibold", style.tone)}>
          <IconComponent className="size-4 shrink-0" aria-hidden /> {title}
        </p>
      )}
      <div className="prose prose-academy sm:prose-sm max-w-none dark:prose-invert [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
        <Markdown>{children}</Markdown>
      </div>
    </aside>
  );
}

const components: Components = {
  code({ className, children, node, ...props }) {
    const language = /language-([\w-]+)/.exec(className ?? "")?.[1];
    const text = String(children).replace(/\n$/, "");
    if (language === "mermaid") return <Mermaid chart={text} />;
    if (language?.startsWith("callout-")) {
      const meta = (node?.data as { meta?: string } | undefined)?.meta ?? "";
      return <Callout kind={language.slice(8)} title={meta}>{text}</Callout>;
    }
    return <code className={className} {...props}>{children}</code>;
  },
  pre({ children, node, ...props }) {
    const child = node?.children[0];
    const cls = child && "properties" in child ? String((child.properties?.className as string[] | undefined)?.join(" ") ?? "") : "";
    if (/language-(mermaid|callout-)/.test(cls)) return <>{children}</>;
    return <pre {...props}>{children}</pre>;
  },
  table({ children }) {
    return <table>{children}</table>;
  },
  a({ href, children }) {
    const external = href?.startsWith("http");
    return <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>;
  },
};

export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug, [rehypeHighlight, { detect: false, ignoreMissing: true }]]} components={components}>
      {preprocess(children)}
    </ReactMarkdown>
  );
}

export function Prose({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("prose prose-academy max-w-none dark:prose-invert prose-headings:scroll-mt-24", className)}>
      <Markdown>{children}</Markdown>
    </div>
  );
}

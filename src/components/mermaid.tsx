"use client";
// © 2026 Riadh MNASRI. MIT License.
// Renders a Mermaid diagram on the client. The source stays in the DOM (visually
// hidden) so the content is readable without JavaScript and by crawlers.
import { useEffect, useId, useRef, useState } from "react";
import { useTheme } from "next-themes";

export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import("mermaid").then(async ({ default: mermaid }) => {
      const dark = resolvedTheme === "dark";
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        fontFamily: "var(--font-jakarta), sans-serif",
        theme: "base",
        themeVariables: dark
          ? { primaryColor: "#15263c", primaryTextColor: "#eaf2fb", primaryBorderColor: "#34d3bf", lineColor: "#8ea2ba", secondaryColor: "#0f2847", tertiaryColor: "#0e1b2d", background: "#0e1b2d", noteBkgColor: "#3a1c17", noteTextColor: "#eaf2fb", clusterBkg: "#0e1b2d", clusterBorder: "#1e3250" }
          : { primaryColor: "#ffffff", primaryTextColor: "#0c1b2e", primaryBorderColor: "#0b8a7c", lineColor: "#56677d", secondaryColor: "#dcebfb", tertiaryColor: "#e9f0f7", background: "#ffffff", noteBkgColor: "#ffe6df", noteTextColor: "#0c1b2e", clusterBkg: "#f4f7fb", clusterBorder: "#d9e3ee" },
      });
      try {
        const { svg } = await mermaid.render(`m${id}-${dark ? "d" : "l"}`, chart);
        if (!cancelled && ref.current) {
          ref.current.innerHTML = svg;
          const diagram = ref.current.querySelector("svg");
          if (diagram?.viewBox.baseVal.width) {
            diagram.style.width = `${diagram.viewBox.baseVal.width}px`;
            diagram.style.maxWidth = "none";
          }
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    });
    return () => { cancelled = true; };
  }, [chart, id, resolvedTheme]);

  return (
    <figure className="not-prose my-6 overflow-x-auto rounded-2xl border border-line bg-surface p-3 sm:p-5 shadow-sm">
      <div ref={ref} className="mx-auto w-max [&_svg]:max-w-none" />
      <pre className={failed ? "text-xs text-muted" : "sr-only"}>{chart}</pre>
    </figure>
  );
}

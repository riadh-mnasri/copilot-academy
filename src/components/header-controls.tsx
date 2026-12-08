"use client";
// © 2026 Riadh MNASRI. MIT License.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useId, useRef, useState, useSyncExternalStore } from "react";
import { Languages, Menu, Moon, Sun, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const other = locale === "fr" ? "en" : "fr";
  const target = pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${other}`);
  return (
    <Link href={target} hrefLang={other} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full lg:min-h-9 border border-line px-2.5 py-1.5 text-sm sm:px-3 text-muted transition hover:border-accent hover:text-accent">
      <Languages className="hidden size-4 sm:block" aria-hidden />
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">{other.toUpperCase()}</span>
    </Link>
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // False on the server, true once hydrated: avoids a theme icon mismatch.
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? "Light mode" : "Dark mode"}
      className="grid size-11 lg:size-9 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent"
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

export function NavLinks({ links, mobile = false }: { links: { href: string; label: string }[]; mobile?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const items = links.map((l) => {
    const active = pathname === l.href || pathname.startsWith(l.href + "/");
    return (
      <Link
        key={l.href}
        href={l.href}
        aria-current={pathname === l.href ? "page" : undefined}
        onClick={() => setOpen(false)}
        className={cn(
          "rounded-full px-3 text-sm transition",
          mobile ? "flex min-h-11 items-center" : "py-1.5",
          active ? "bg-ink text-bg" : "text-muted hover:bg-surface-2 hover:text-ink",
        )}
      >
        {l.label}
      </Link>
    );
  });
  if (!mobile) return <nav className="hidden items-center gap-1 lg:flex">{items}</nav>;
  return (
    <div className="lg:hidden" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <button ref={trigger} type="button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} aria-controls={menuId} className="grid size-11 lg:size-9 place-items-center rounded-full border border-line text-muted">
        {open ? <X className="size-4" /> : <Menu className="size-4" />}
      </button>
      <nav id={menuId} aria-label="Menu" className={cn("absolute inset-x-3 top-full max-h-[calc(100dvh-4.5rem)] flex-col gap-1 overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface p-2 shadow-xl", open ? "flex" : "hidden")}>{items}</nav>
    </div>
  );
}

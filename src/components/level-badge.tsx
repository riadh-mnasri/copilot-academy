import type { Level } from "@/lib/content";
import { cn } from "@/lib/utils";

const STYLES: Record<Level, string> = {
  beginner: "bg-teal-soft text-teal",
  intermediate: "bg-accent-soft text-accent",
  advanced: "bg-ink text-bg",
};

export function LevelBadge({ level, label }: { level: Level; label: string }) {
  return <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", STYLES[level])}>{label}</span>;
}

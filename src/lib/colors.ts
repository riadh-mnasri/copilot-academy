// © 2026 Riadh MNASRI. MIT License.
// Each module gets its own colour, cycling through the palette.
const TONES = [
  { solid: "bg-teal text-white dark:text-ink", soft: "bg-teal-soft", text: "text-teal", ring: "hover:border-teal/60", bar: "bg-teal" },
  { solid: "bg-accent text-white dark:text-ink", soft: "bg-accent-soft", text: "text-accent", ring: "hover:border-accent/60", bar: "bg-accent" },
  { solid: "bg-sky text-white dark:text-ink", soft: "bg-sky-soft", text: "text-sky", ring: "hover:border-sky/60", bar: "bg-sky" },
  { solid: "bg-sun text-white dark:text-ink", soft: "bg-sun-soft", text: "text-sun", ring: "hover:border-sun/60", bar: "bg-sun" },
] as const;

export function tone(order: number) {
  return TONES[(order - 1) % TONES.length]!;
}

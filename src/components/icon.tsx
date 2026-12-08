// © 2026 Riadh MNASRI. MIT License.
import { icons, type LucideProps } from "lucide-react";

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Component = icons[name as keyof typeof icons] ?? icons.Circle;
  return <Component aria-hidden {...props} />;
}

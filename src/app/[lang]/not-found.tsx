import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-32 text-center">
      <p className="font-display text-7xl font-semibold text-accent">404</p>
      <p className="mt-4 text-muted">Page introuvable · Page not found</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-ink px-5 py-2.5 text-sm text-bg">Accueil · Home</Link>
    </div>
  );
}

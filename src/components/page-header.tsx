export function PageHeader({ kicker, title, lead }: { kicker?: string; title: string; lead?: string }) {
  return (
    <header className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:pb-8 sm:pt-14">
      {kicker && <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">{kicker}</p>}
      <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl tracking-tight md:text-5xl">{title}</h1>
      {lead && <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">{lead}</p>}
    </header>
  );
}

type Heading = { id: string; text: string };

export function ReadingContents({ label, headings }: { label: string; headings: Heading[] }) {
  if (!headings.length) return null;

  const links = (
    <ol className="space-y-1 border-l border-line">
      {headings.map(({ id, text }) => (
        <li key={id}>
          <a href={`#${id}`} className="-ml-px flex min-h-11 items-center border-l border-transparent py-2 pl-3 text-sm text-muted hover:border-accent hover:text-ink lg:min-h-0 lg:py-1">
            {text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="rounded-2xl border border-line bg-surface px-4 lg:hidden">
        <summary className="cursor-pointer py-3.5 text-sm font-semibold">{label}</summary>
        <nav aria-label={label} className="pb-3">{links}</nav>
      </details>
      <aside className="hidden lg:col-start-2 lg:row-start-1 lg:block">
        <nav aria-label={label} className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">{label}</p>
          {links}
        </nav>
      </aside>
    </>
  );
}

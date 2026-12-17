/**
 * Shared "simple, readable, with a side index" layout for the legal/FAQ
 * pages: a sticky left-hand index of section headings on desktop, a plain
 * stacked list above the content on mobile (no sticky/fixed width there,
 * so it never causes horizontal overflow at small viewports).
 */
export function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function PolicyLayout({ items, children }) {
  return (
    <div className="mx-auto max-w-content px-6 grid md:grid-cols-[220px_1fr] gap-10 md:gap-16 items-start">
      <nav aria-label="On this page" className="md:sticky md:top-28">
        <p className="font-heading text-xs font-semibold uppercase tracking-wide text-leaf mb-3">
          On this page
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:block md:space-y-2 md:border-l md:border-ink-green/10">
          {items.map((it) => (
            <li key={it.id} className="md:pl-4">
              <a
                href={`#${it.id}`}
                className="text-ink-green/65 hover:text-leaf transition-colors leading-relaxed"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="max-w-3xl space-y-10 text-ink-green/80 leading-relaxed">{children}</div>
    </div>
  );
}

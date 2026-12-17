import copy from "@/content/homepage/copy.json";

const SOCIAL_ICON = {
  Facebook: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M13.5 21v-7.6h2.55l.38-3H13.5V8.4c0-.87.24-1.46 1.5-1.46h1.6V4.26C16.3 4.18 15.3 4.1 14.15 4.1c-2.4 0-4.05 1.47-4.05 4.16v2.32H7.54v3h2.56V21h3.4Z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M4.98 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3v11.5h-3V9Zm6.2 0h2.88v1.57h.04c.4-.75 1.38-1.57 2.84-1.57 3.04 0 3.6 2 3.6 4.6v6.9h-3v-6.12c0-1.46-.03-3.34-2.03-3.34-2.04 0-2.35 1.6-2.35 3.24v6.22h-3V9Z" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M21.6 7.6a2.8 2.8 0 0 0-2-2C17.9 5 12 5 12 5s-5.9 0-7.6.6a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.4 2.8 2.8 0 0 0 2 2C6.1 19 12 19 12 19s5.9 0 7.6-.6a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.4ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  ),
};

export default function WhereNextFooter() {
  return (
    <>
      <section className="bg-ink-green py-section">
        <div className="mx-auto max-w-content px-6">
          <h2 className="font-heading font-semibold text-h2 text-cream mb-14">
            {copy.whereNext.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {copy.whereNext.columns.map((col) => (
              <div key={col.heading} className="border-t border-cream/20 pt-6">
                <h3 className="font-heading font-semibold text-xl text-leaf mb-3">
                  {col.heading}
                </h3>
                <p className="font-heading text-cream/75 leading-relaxed">
                  {col.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-cream pt-16 pb-10">
        <div className="mx-auto max-w-content px-6">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/homepage/logos/pranav-logo-full.webp"
                  alt="Pranav Foundation"
                  className="h-20 w-auto object-contain"
                />
              </div>
              <p className="text-sm text-ink-green/60 max-w-xs font-heading leading-relaxed">
                {copy.meta.address}
              </p>
              <p className="text-sm text-ink-green/60 mt-2 font-heading">
                {copy.meta.phones.join(" · ")}
              </p>
              <p className="text-sm text-ink-green/60 font-heading">
                {copy.meta.emails.join(" · ")}
              </p>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-ink-green mb-4">
                Useful links
              </h4>
              <ul className="space-y-2">
                {copy.footer.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm text-ink-green/70 hover:text-leaf font-heading"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded bg-yellow p-6 max-w-xs">
              <h4 className="font-heading font-semibold text-ink-green mb-2">
                Follow us
              </h4>
              <p className="text-sm text-ink-green/75 font-heading mb-4 leading-relaxed">
                Head over to our social channels to stay up to date.
              </p>
              <div className="flex gap-3">
                {copy.footer.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-green text-cream hover:bg-deep-green transition-colors"
                  >
                    {SOCIAL_ICON[s.label]}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-ink-green/10 text-xs text-ink-green/50 font-heading">
            Pranav Foundation is a charitable trust registered under the Indian
            Trusts Act 1882 (Reg. No: JAY-4-00309-2023-24). © {new Date().getFullYear()} All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}

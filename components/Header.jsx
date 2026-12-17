"use client";

import { useState } from "react";
import copy from "@/content/homepage/copy.json";
import ourWork from "@/content/our-work.json";

const CENTER_NAV = [
  { label: "About", href: "/about" },
  { label: "Our Work", href: "/our-work", dropdown: true },
  { label: "Stories", href: "/stories" },
  { label: "Videos", href: "/videos" },
  { label: "Transparency", href: "/transparency" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header id="site-header" className="fixed top-4 md:top-6 left-0 right-0 z-50 pointer-events-none">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          {/* Desktop / tablet ≥1024px: single floating rounded bar */}
          <div className="hidden lg:flex pointer-events-auto items-center gap-1 rounded-full bg-white/95 backdrop-blur shadow-lg px-2 py-2">
            <a href="/" className="flex items-center gap-2 rounded-full pl-2 pr-4 py-1.5 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/homepage/logos/pranav-icon.webp"
                alt="Pranav Foundation"
                className="h-8 w-8 shrink-0 object-contain"
              />
              <span className="font-heading font-semibold text-ink-green text-base tracking-tight whitespace-nowrap">
                Pranav Foundation
              </span>
            </a>

            <nav className="flex items-center gap-1 mx-auto">
              {CENTER_NAV.map((item) =>
                item.dropdown ? (
                  <div key={item.href} className="group relative">
                    <a
                      href={item.href}
                      className="flex items-center gap-1 rounded-full px-4 py-2 font-heading text-sm font-semibold text-ink-green hover:bg-sand transition-colors"
                    >
                      {item.label}
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
                        <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                    <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="w-64 rounded-2xl bg-white shadow-lg p-2">
                        {ourWork.map((w) => (
                          <a
                            key={w.slug}
                            href={`/our-work/${w.slug}`}
                            className="block rounded-xl px-3 py-2 font-heading text-sm text-ink-green hover:bg-sand transition-colors"
                          >
                            {w.title}
                          </a>
                        ))}
                        <a
                          href="/our-work"
                          className="link-arrow mt-1 block rounded-xl px-3 py-2 font-heading text-sm font-semibold text-leaf hover:bg-sand transition-colors"
                        >
                          All our work <span className="btn-arrow">→</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-full px-4 py-2 font-heading text-sm font-semibold text-ink-green hover:bg-sand transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                )
              )}
            </nav>

            <a
              href="/donate"
              className="btn-fill shrink-0 rounded-full bg-orange px-6 py-2.5 font-heading text-sm font-semibold text-cream whitespace-nowrap"
              style={{ "--btn-fill-bg": "#00521A", "--btn-fill-fg": "#FBF8F2" }}
            >
              Donate
            </a>
          </div>

          {/* Below 1024px: logo, Donate, full-screen menu trigger */}
          <div className="flex lg:hidden pointer-events-auto items-center justify-between rounded-full bg-white/95 backdrop-blur shadow-lg pl-2 pr-2 py-2">
            <a href="/" className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/homepage/logos/pranav-icon.webp"
                alt="Pranav Foundation"
                className="h-8 w-8 shrink-0 object-contain"
              />
              <span className="hidden sm:inline font-heading font-semibold text-ink-green text-base tracking-tight whitespace-nowrap">
                Pranav Foundation
              </span>
            </a>

            <div className="flex items-center gap-2">
              <a
                href="/donate"
                className="btn-fill rounded-full bg-orange px-5 py-2.5 font-heading text-sm font-semibold text-cream"
                style={{ "--btn-fill-bg": "#00521A", "--btn-fill-fg": "#FBF8F2" }}
              >
                Donate
              </a>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-green"
              >
                <span className="flex flex-col gap-[5px]">
                  <span className="block h-[2px] w-5 bg-cream" />
                  <span className="block h-[2px] w-5 bg-cream" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] bg-ink-green text-cream transition-transform duration-500 ease-out ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto max-w-content h-full px-6 md:px-8 py-8 flex flex-col overflow-y-auto">
          <div className="flex items-center justify-between">
            <span className="font-heading font-semibold text-lg">Pranav Foundation</span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="font-heading text-sm tracking-wide text-pale-green"
            >
              Close ✕
            </button>
          </div>

          <nav className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {copy.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-heading text-3xl md:text-4xl font-medium hover:text-leaf transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/transparency"
              onClick={() => setOpen(false)}
              className="font-heading text-3xl md:text-4xl font-medium hover:text-leaf transition-colors"
            >
              Transparency
            </a>
          </nav>

          <div className="mt-auto pt-10 border-t border-cream/15 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-cream/70">
            <span>{copy.meta.address}</span>
            <div className="flex gap-4">
              {copy.footer.socials.map((s) => (
                <a key={s.label} href={s.href} className="hover:text-leaf">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

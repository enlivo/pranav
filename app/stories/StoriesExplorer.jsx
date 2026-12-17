"use client";

import { useMemo, useState } from "react";
import Reveal from "@/components/ui/Reveal";

function formatDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
}

export default function StoriesExplorer({ posts }) {
  const sorted = useMemo(
    () => [...posts].sort((a, b) => (b.date || "").localeCompare(a.date || "")),
    [posts]
  );
  const featured = sorted.slice(0, 5);

  const years = useMemo(
    () => [...new Set(posts.map((p) => new Date(p.date).getFullYear()))].sort((a, b) => b - a),
    [posts]
  );
  const topics = useMemo(() => [...new Set(posts.map((p) => p.topic))].sort(), [posts]);

  const [year, setYear] = useState("all");
  const [topic, setTopic] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter((p) => {
      if (year !== "all" && String(new Date(p.date).getFullYear()) !== year) return false;
      if (topic !== "all" && p.topic !== topic) return false;
      if (q && !(p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [sorted, year, topic, query]);

  return (
    <>
      {/* Featured slider — a horizontally scrollable, swipe/touch-friendly
          row of the most recent stories. Not hover-gated: works by scroll
          or touch-drag on any device. */}
      <section className="bg-cream pt-section pb-14">
        <div className="mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-xl text-ink-green mb-6">
            Latest from the ground
          </Reveal>
        </div>
        <div className="flex gap-6 overflow-x-auto px-6 pb-4 snap-x snap-mandatory mx-auto max-w-content md:px-6">
          {featured.map((p) => (
            <a
              key={p.slug}
              href={`/stories/${p.slug}`}
              className="card-hover group flex w-[78vw] shrink-0 snap-start flex-col sm:w-[46vw] md:w-[34vw] lg:w-[30rem]"
            >
              <div className="card-img-zoom aspect-[16/10] overflow-hidden rounded bg-sand">
                {p.images[0] ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={p.images[0]} alt={p.title} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-ink-green/30">
                    No photo
                  </div>
                )}
              </div>
              <span className="mt-4 font-heading text-xs font-semibold uppercase tracking-wide text-leaf">
                {p.topic}
              </span>
              <h3 className="card-title-underline inline mt-1 font-heading text-xl font-semibold text-ink-green leading-snug">
                {p.title}
              </h3>
              <p className="mt-1 text-sm text-ink-green/50">{formatDate(p.date)}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="bg-cream pb-10">
        <div className="mx-auto max-w-content px-6 flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="stories-search">
            Search stories
          </label>
          <input
            id="stories-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stories…"
            className="w-full sm:w-64 rounded border border-ink-green/15 bg-white px-4 py-2.5 text-sm text-ink-green placeholder:text-ink-green/40 focus:border-leaf focus:outline-none"
          />

          <label className="sr-only" htmlFor="stories-year">
            Filter by year
          </label>
          <select
            id="stories-year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="rounded border border-ink-green/15 bg-white px-4 py-2.5 text-sm text-ink-green focus:border-leaf focus:outline-none"
          >
            <option value="all">All years</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="stories-topic">
            Filter by category
          </label>
          <select
            id="stories-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="rounded border border-ink-green/15 bg-white px-4 py-2.5 text-sm text-ink-green focus:border-leaf focus:outline-none"
          >
            <option value="all">All categories</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          {(year !== "all" || topic !== "all" || query) && (
            <button
              type="button"
              onClick={() => {
                setYear("all");
                setTopic("all");
                setQuery("");
              }}
              className="link-arrow font-heading text-sm font-semibold text-ink-green/60 hover:text-ink-green"
            >
              Clear filters
            </button>
          )}

          <span className="ml-auto text-sm text-ink-green/50">
            {filtered.length} {filtered.length === 1 ? "story" : "stories"}
          </span>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-cream pb-section">
        <div className="mx-auto max-w-content px-6">
          {filtered.length === 0 ? (
            <p className="py-20 text-center text-ink-green/60">
              No stories match those filters — try clearing one of them above.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((p, i) => (
                <Reveal
                  key={p.slug}
                  as="a"
                  href={`/stories/${p.slug}`}
                  index={i % 6}
                  className="card-hover group flex flex-col"
                >
                  <div className="card-img-zoom aspect-[4/3] overflow-hidden rounded bg-sand">
                    {p.images[0] ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm text-ink-green/30">
                        No photo
                      </div>
                    )}
                  </div>
                  <span className="mt-4 font-heading text-xs font-semibold uppercase tracking-wide text-leaf">
                    {p.topic}
                  </span>
                  <h2 className="card-title-underline inline mt-1 font-heading font-semibold text-lg text-ink-green leading-snug">
                    {p.title}
                  </h2>
                  <p className="mt-1 text-sm text-ink-green/50">{formatDate(p.date)}</p>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

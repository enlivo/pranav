"use client";

import { useMemo, useState } from "react";

function formatDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
}

function Chip({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 font-heading text-sm font-medium transition-colors ${
        active
          ? "border-leaf bg-leaf text-ink-green"
          : "border-cream/25 text-cream/70 hover:border-cream/50 hover:text-cream"
      }`}
    >
      {children}
    </button>
  );
}

/**
 * Real year + topic filters over the completed-projects list (sourced from
 * posts.json — every entry is a real, documented project).
 */
export default function FilteredProjectList({ projects }) {
  const years = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => new Date(p.date).getFullYear()))).sort((a, b) => b - a)],
    [projects]
  );
  const topics = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.topic))).sort()], [projects]);

  const [year, setYear] = useState("All");
  const [topic, setTopic] = useState("All");

  const filtered = projects.filter((p) => {
    const matchesYear = year === "All" || new Date(p.date).getFullYear() === year;
    const matchesTopic = topic === "All" || p.topic === topic;
    return matchesYear && matchesTopic;
  });

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {years.map((y) => (
          <Chip key={y} active={year === y} onClick={() => setYear(y)}>
            {y}
          </Chip>
        ))}
      </div>
      <div className="mb-10 flex flex-wrap gap-2">
        {topics.map((t) => (
          <Chip key={t} active={topic === t} onClick={() => setTopic(t)}>
            {t}
          </Chip>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-cream/50">No projects match that filter.</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((p) => (
            <a
              key={p.slug}
              href={`/stories/${p.slug}`}
              className="card-hover group flex items-center gap-5 rounded bg-cream/5 p-4"
            >
              <div className="card-img-zoom h-16 w-16 shrink-0 overflow-hidden rounded bg-cream/10">
                {p.images[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.images[0]} alt={p.title} className="h-full w-full object-cover" />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="card-title-underline inline font-heading font-semibold text-cream">{p.title}</p>
                <p className="text-sm text-cream/50">
                  {p.topic} · {formatDate(p.date)}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

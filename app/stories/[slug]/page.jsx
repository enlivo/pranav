import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import posts from "@/content/posts.json";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = posts.find((item) => item.slug === slug);
  if (!p) return {};
  return { title: `${p.title} — Pranav Foundation`, description: p.excerpt };
}

function formatDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
}

export default async function StoryPage({ params }) {
  const { slug } = await params;
  const p = posts.find((item) => item.slug === slug);
  if (!p) notFound();

  return (
    <>
      <PageHero eyebrow={`${p.topic} · ${formatDate(p.date)}`} title={p.title} />

      <section className="bg-cream py-section">
        <div className="mx-auto max-w-3xl px-6">
          {p.images[0] ? (
            <div className="mb-10 aspect-[16/9] overflow-hidden rounded organic-mask-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.images[0]} alt={p.title} className="h-full w-full object-cover" />
            </div>
          ) : null}

          <div className="space-y-5 text-lg text-ink-green/80 leading-relaxed">
            {p.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {p.images.length > 1 ? (
            <div className="mt-10 grid grid-cols-2 gap-4">
              {p.images.slice(1).map((src, i) => (
                <div key={src} className="aspect-[4/3] overflow-hidden rounded">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`${p.title} ${i + 2}`} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-14">
            <a
              href="/stories"
              className="inline-flex items-center gap-1 font-heading text-sm font-semibold text-ink-green hover:text-leaf transition-colors"
            >
              ← All stories
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

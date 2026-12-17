import PageHero from "@/components/ui/PageHero";
import PolicyLayout, { slugifyHeading } from "@/components/ui/PolicyLayout";
import faqs from "@/content/faqs.json";

export const metadata = {
  title: "FAQ — Pranav Foundation",
  description: "Frequently asked questions about Pranav Foundation, our programmes and donations.",
};

export default function FaqPage() {
  const items = faqs.map((group) => ({ id: slugifyHeading(group.group), label: group.group }));

  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" />

      <section className="bg-cream py-section">
        <PolicyLayout items={items}>
          {faqs.map((group) => (
            <div key={group.group} id={slugifyHeading(group.group)} className="scroll-mt-28">
              <h2 className="font-heading font-semibold text-2xl text-ink-green mb-6">{group.group}</h2>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <details key={item.q} className="group bg-sand rounded px-6 py-4">
                    <summary className="cursor-pointer font-heading font-semibold text-ink-green list-none flex items-center justify-between gap-4">
                      {item.q}
                      <span className="shrink-0 text-leaf transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-ink-green/75 leading-relaxed">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </PolicyLayout>
      </section>
    </>
  );
}

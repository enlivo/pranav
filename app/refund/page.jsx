import PageHero from "@/components/ui/PageHero";
import PolicyLayout, { slugifyHeading } from "@/components/ui/PolicyLayout";
import refund from "@/content/legal/refund.json";

export const metadata = {
  title: "Refund Policy — Pranav Foundation",
  description: "Pranav Foundation's policy on donation refunds and corrections.",
};

export default function RefundPage() {
  const items = refund.sections.map((s) => ({ id: slugifyHeading(s.heading), label: s.heading }));

  return (
    <>
      <PageHero eyebrow="Legal" title="Refund Policy" subtitle={refund.updated} />

      <section className="bg-cream py-section">
        <PolicyLayout items={items}>
          <div className="rounded bg-orange/10 border border-orange/30 p-5 text-sm text-ink-green/80">
            This page has not yet been reviewed by legal counsel — please have it checked
            before treating it as binding.
          </div>

          {refund.sections.map((s) => (
            <div key={s.heading} id={slugifyHeading(s.heading)} className="scroll-mt-28">
              <h2 className="font-heading font-semibold text-xl text-ink-green mb-2">{s.heading}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="mb-3 last:mb-0">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </PolicyLayout>
      </section>
    </>
  );
}

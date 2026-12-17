import PageHero from "@/components/ui/PageHero";
import PolicyLayout, { slugifyHeading } from "@/components/ui/PolicyLayout";
import privacy from "@/content/legal/privacy.json";

export const metadata = {
  title: "Privacy Policy — Pranav Foundation",
  description: "How Pranav Foundation handles the information visitors and donors share with us.",
};

export default function PrivacyPage() {
  const items = privacy.sections.map((s) => ({ id: slugifyHeading(s.heading), label: s.heading }));

  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle={privacy.updated} />

      <section className="bg-cream py-section">
        <PolicyLayout items={items}>
          <div className="rounded bg-orange/10 border border-orange/30 p-5 text-sm text-ink-green/80">
            This page adapts the Foundation&rsquo;s existing Privacy Policy for a
            donation-based site. It has not yet been reviewed by legal counsel — please
            have it checked before treating it as binding.
          </div>

          {privacy.sections.map((s) => (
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

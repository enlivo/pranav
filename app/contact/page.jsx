import MotifCluster from "@/components/ui/MotifCluster";
import ToranDivider from "@/components/ui/ToranDivider";
import BridgeEdge from "@/components/ui/BridgeEdge";
import Reveal from "@/components/ui/Reveal";
import ContactMailForm from "@/components/ui/ContactMailForm";
import copy from "@/content/homepage/copy.json";
import faqs from "@/content/faqs.json";

export const metadata = {
  title: "Contact Us — Pranav Foundation",
  description: "Get in touch with Pranav Foundation — to volunteer, donate, partner or ask a question.",
};

const JUMPS = [
  { href: "#get-in-touch", label: "Get in touch" },
  { href: "#faqs", label: "FAQs" },
  { href: "#address", label: "Address" },
];

export default function ContactPage() {
  const { address, phones, emails } = copy.meta;

  return (
    <>
      {/* Dark opening */}
      <section className="relative overflow-hidden bg-ink-green pt-36 pb-16 md:pt-44 md:pb-20">
        <MotifCluster corner="top-right" tone="#4BAE44" />
        <MotifCluster corner="bottom-left" tone="#F6CE40" size={70} count={4} />
        <div className="relative z-10 mx-auto max-w-content px-6">
          <Reveal as="span" className="block font-heading text-sm font-semibold uppercase tracking-wide text-leaf">
            Contact us
          </Reveal>
          <Reveal
            as="h1"
            index={1}
            className="mt-4 max-w-3xl font-heading font-semibold text-4xl leading-[1.05] text-cream md:text-6xl"
          >
            Want to get in touch?
          </Reveal>
          <Reveal
            as="p"
            index={2}
            className="mt-5 max-w-xl text-lg text-cream/75 font-heading leading-relaxed"
          >
            You can reach us to contribute, enquire, learn more, or associate in whichever
            way suits you. You&rsquo;re always welcome.
          </Reveal>

          {/* Jump buttons */}
          <Reveal index={3} className="mt-9 flex flex-wrap gap-3">
            {JUMPS.map((j) => (
              <a
                key={j.href}
                href={j.href}
                className="btn-fill inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 font-heading text-sm font-semibold text-cream"
                style={{ "--btn-fill-bg": "#FBF8F2", "--btn-fill-fg": "#1D2E23" }}
              >
                {j.label}
                <span className="btn-arrow">↓</span>
              </a>
            ))}
          </Reveal>
        </div>
        <BridgeEdge fill="#FBF8F2" />
      </section>

      {/* Get in touch: contact cards + mailto form */}
      <section id="get-in-touch" className="scroll-mt-28 bg-cream py-section">
        <div className="mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green mb-10">
            Get in touch
          </Reveal>

          <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-start">
            <Reveal index={1} className="grid gap-6 sm:grid-cols-2 md:grid-cols-1">
              <div className="card-hover rounded bg-sand p-7">
                <h3 className="font-heading font-semibold text-lg text-ink-green mb-3">Visit us</h3>
                <p className="text-ink-green/75 leading-relaxed">{address}</p>
              </div>

              <div className="card-hover rounded bg-sand p-7">
                <h3 className="font-heading font-semibold text-lg text-ink-green mb-3">Call us</h3>
                {phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/\s+/g, "")}`}
                    className="link-arrow block text-ink-green/75 hover:text-leaf transition-colors mb-1"
                  >
                    {p}
                  </a>
                ))}
              </div>

              <div className="card-hover rounded bg-sand p-7 sm:col-span-2 md:col-span-1">
                <h3 className="font-heading font-semibold text-lg text-ink-green mb-3">Email us</h3>
                {emails.map((e) => (
                  <a
                    key={e}
                    href={`mailto:${e}`}
                    className="link-arrow block text-ink-green/75 hover:text-leaf transition-colors mb-1"
                  >
                    {e}
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal index={2} className="rounded bg-sand p-7 md:p-8">
              <h3 className="font-heading font-semibold text-lg text-ink-green mb-1">Write to us</h3>
              <p className="text-sm text-ink-green/60 mb-5">
                Fill this in and it opens a ready-to-send draft in your own email app — nothing
                is submitted from this page.
              </p>
              <ContactMailForm email={emails[0]} />
            </Reveal>
          </div>
        </div>
      </section>

      <ToranDivider />

      {/* FAQs */}
      <section id="faqs" className="scroll-mt-28 bg-cream py-section">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-10 flex items-end justify-between gap-6">
            <Reveal as="h2" className="font-heading font-semibold text-h2 text-ink-green">
              Frequently asked
            </Reveal>
            <Reveal as="a" index={1} href="/faqs" className="link-arrow shrink-0 font-heading text-sm font-semibold text-leaf">
              See all FAQs
              <span className="btn-arrow ml-1 inline-block">→</span>
            </Reveal>
          </div>

          <Reveal index={2} className="space-y-10">
            {faqs.map((group) => (
              <div key={group.group}>
                <h3 className="font-heading font-semibold text-xl text-ink-green mb-4">{group.group}</h3>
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
          </Reveal>
        </div>
      </section>

      {/* Address */}
      <section id="address" className="scroll-mt-28 bg-ink-green py-section">
        <div className="mx-auto max-w-content px-6">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-cream mb-10">
            Find us
          </Reveal>
          <Reveal index={1} className="grid gap-6 md:grid-cols-2">
            <div className="rounded border border-cream/15 p-7">
              <p className="font-heading text-xs font-semibold uppercase tracking-wide text-leaf mb-2">
                Registered office
              </p>
              <p className="text-lg text-cream/85 leading-relaxed">{address}</p>
            </div>
            <div className="rounded border border-cream/15 p-7">
              <p className="font-heading text-xs font-semibold uppercase tracking-wide text-leaf mb-2">
                Goshala
              </p>
              <p className="text-lg text-cream/85 leading-relaxed">
                Payaswini Goshala, Kodialbail, Ubaradka Mittur Village, Sullia Taluk,
                Dakshina Kannada District.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

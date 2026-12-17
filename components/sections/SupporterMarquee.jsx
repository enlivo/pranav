import supporters from "@/content/homepage/supporters.json";

export default function SupporterMarquee() {
  const row = [...supporters, ...supporters];

  return (
    <section className="bg-cream py-16 border-y border-ink-green/10">
      <div className="mx-auto max-w-content px-6 mb-8">
        <p className="text-center font-heading text-sm font-semibold uppercase tracking-wide text-ink-green/50">
          Supported by
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-14 items-center">
          {row.map((logo, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={logo.src}
              alt={logo.name}
              title={logo.name}
              className="h-14 md:h-20 w-auto object-contain transition duration-300 hover:scale-105"
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}

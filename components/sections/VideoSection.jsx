import videos from "@/content/videos.json";
import YouTubeFacade from "@/components/ui/YouTubeFacade";
import Reveal from "@/components/ui/Reveal";

const INTRO_ID = "ldVlj1BxFDk"; // "Pranav Foundation Introduction"
const PICK_IDS = [
  "8dieJfD0khA", // Pranava Setu — Athyadi Walkway Bridge Project Details
  "mYIZgN-3DEY", // Pranav Foundation Dialysis Centre
  "H6aOzD3lzO0", // Education Sector Project of Pranav Foundation
  "SU1kdgsX2Qg", // Kittaganahalli Lake Cleaning & Painting
  "X6VqoBtiJSc", // Guruvandana - 2023
  "9QXr-0nL4TE", // Tejasvi Surya | Pranav Foundation
];

export default function VideoSection() {
  const intro = videos.find((v) => v.id === INTRO_ID);
  const picks = PICK_IDS.map((id) => videos.find((v) => v.id === id)).filter(Boolean);

  return (
    <section className="bg-ink-green py-section">
      <div className="mx-auto max-w-content px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <Reveal as="h2" className="font-heading font-semibold text-h2 text-cream">
            See the work, in our own words
          </Reveal>
          <a
            href="/videos"
            className="btn-fill inline-flex w-fit items-center gap-2 rounded bg-orange px-6 py-3 font-heading font-semibold text-cream"
            style={{ "--btn-fill-bg": "#F6CE40", "--btn-fill-fg": "#1D2E23" }}
          >
            All videos
            <span className="btn-arrow">→</span>
          </a>
        </div>

        {intro ? (
          <div className="mb-8 rounded overflow-hidden">
            <YouTubeFacade id={intro.id} title={intro.title} large />
          </div>
        ) : null}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {picks.map((v) => (
            <div key={v.id} className="rounded overflow-hidden">
              <YouTubeFacade id={v.id} title={v.title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import PageHero from "@/components/ui/PageHero";
import posts from "@/content/posts.json";
import StoriesExplorer from "./StoriesExplorer";

export const metadata = {
  title: "Stories — Pranav Foundation",
  description: "Real stories from Pranav Foundation's work across health, education, environment, culture and disaster relief.",
};

export default function StoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Stories"
        title="Every project, as it happened."
        subtitle={`${posts.length} real stories from the ground — dialysis centres, digital classrooms, clean-up drives and more.`}
      />
      <StoriesExplorer posts={posts} />
    </>
  );
}

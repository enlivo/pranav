import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, "content/posts");
const MEDIA_DIR = path.join(ROOT, "media-originals");
const OUT_DIR = path.join(ROOT, "public/homepage/photos/posts");

fs.mkdirSync(OUT_DIR, { recursive: true });

const SKIP_FILES = new Set(["23099-2.md"]); // duplicate of digital-classroom-project.md

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return { meta: {}, body: raw };
  const meta = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].replace(/^"|"$/g, "");
  }
  return { meta, body: m[2] };
}

function cleanParagraphs(body) {
  const lines = body.split("\n");
  const paras = [];
  let buf = [];
  const flush = () => {
    const text = buf.join(" ").trim();
    buf = [];
    if (!text) return;
    if (text.startsWith("#")) return;
    if (text.startsWith("![")) return;
    if (/^\d+\s*\+?$/.test(text)) return;
    if (/pranavfoundation\.org|mailto:|tel:|Facebook-f|Instagram|Linkedin-in|Quick Links|Subscribe to our newsletter|Copyright|FAQ\]|Previous\s*Next/i.test(text)) return;
    if (text.length < 25) return;
    paras.push(text);
  };
  for (const line of lines) {
    if (line.trim() === "") {
      flush();
    } else {
      buf.push(line.trim());
    }
  }
  flush();
  return paras;
}

const TOPIC_KEYWORDS = [
  { topic: "Health", words: ["dialysis", "health", "medical", "covid", "oxygen", "cancer", "hospital"] },
  { topic: "Education", words: ["digital classroom", "pustaka", "school", "education", "computer lab", "college", "student"] },
  { topic: "Environment", words: ["environment", "water", "swachh", "clean", "plant", "plog", "medicinal"] },
  { topic: "Culture", words: ["yakshagana", "culture", "guru", "padma", "rajyothsava", "millets", "farming"] },
  { topic: "Community", words: ["women", "independence", "walk", "talk", "drug"] },
];

function guessTopic(title, folderCounts) {
  const sorted = Object.entries(folderCounts).sort((a, b) => b[1] - a[1]);
  const folderMap = { health: "Health", education: "Education", environment: "Environment", culture: "Culture", "disaster-relief": "Disaster Relief" };
  if (sorted.length && folderMap[sorted[0][0]]) return folderMap[sorted[0][0]];
  const lower = title.toLowerCase();
  for (const { topic, words } of TOPIC_KEYWORDS) {
    if (words.some((w) => lower.includes(w))) return topic;
  }
  return "Community";
}

const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md") && !SKIP_FILES.has(f));

const posts = [];

for (const file of files) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { meta, body } = parseFrontmatter(raw);
  const title = meta.title || file.replace(/\.md$/, "");
  const fmSlug = meta.slug || "";
  const cleanSlug = /^[a-z][a-z0-9-]{4,}$/.test(fmSlug) && !/^\d/.test(fmSlug)
    ? fmSlug
    : slugify(title);

  const paragraphs = cleanParagraphs(body);

  // find matching local images by the frontmatter slug prefix across all category folders
  let images = [];
  const folderCounts = {};
  if (fmSlug) {
    try {
      const found = execSync(
        `find "${MEDIA_DIR}" -iname "${fmSlug.replace(/"/g, "")}__*" 2>/dev/null`,
        { encoding: "utf8" }
      )
        .split("\n")
        .filter(Boolean)
        .filter((p) => /\.(jpe?g|png|webp)$/i.test(p));
      images = found.sort();
      for (const p of images) {
        const folder = path.basename(path.dirname(p));
        folderCounts[folder] = (folderCounts[folder] || 0) + 1;
      }
    } catch {
      images = [];
    }
  }

  const picked = images.slice(0, 3);
  const publicImages = [];
  picked.forEach((src, i) => {
    const outName = `${cleanSlug}-${i + 1}.webp`;
    const outPath = path.join(OUT_DIR, outName);
    try {
      execSync(`magick "${src}" -resize 1600x1600\\> -quality 85 "${outPath}"`);
      publicImages.push(`/homepage/photos/posts/${outName}`);
    } catch (e) {
      // skip unreadable/corrupt source
    }
  });

  const topic = guessTopic(title, folderCounts);
  const dateStr = meta.date ? meta.date.slice(0, 10) : null;

  posts.push({
    slug: cleanSlug,
    title,
    date: dateStr,
    topic,
    excerpt: (paragraphs[0] || "").slice(0, 180),
    body: paragraphs,
    images: publicImages,
  });
}

posts.sort((a, b) => (b.date || "").localeCompare(a.date || ""));

fs.writeFileSync(path.join(ROOT, "content/posts.json"), JSON.stringify(posts, null, 2) + "\n");
console.log(`Wrote ${posts.length} posts, ${posts.reduce((n, p) => n + p.images.length, 0)} images converted.`);
posts.forEach((p) => console.log(`- ${p.slug} [${p.topic}] images=${p.images.length} paras=${p.body.length}`));

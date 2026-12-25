import fs from "node:fs";
import path from "node:path";

const token = process.env.STORYBLOK_TOKEN;
const version = process.env.STORYBLOK_VERSION || "published";
const target = path.resolve("src/data/site.json");

if (!token) {
  console.log("STORYBLOK_TOKEN not set — using local src/data/site.json");
  process.exit(0);
}
try {
  const res = await fetch(
    `https://api.storyblok.com/v2/cdn/stories/home?version=${version}&token=${token}`,
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!data?.story?.content) throw new Error("Missing story.content");
  const existing = JSON.parse(fs.readFileSync(target, "utf8"));
  fs.writeFileSync(
    target,
    JSON.stringify({ ...existing, ...data.story.content }, null, 2),
  );
  console.log("Synced Storyblok -> src/data/site.json");
} catch (err) {
  console.warn(
    `Storyblok fetch skipped (${err.message}). Keeping local src/data/site.json.`,
  );
}

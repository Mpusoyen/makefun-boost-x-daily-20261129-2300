// Boost entry for make.fun's "Boost make.fun's newest posts on X" bounty.
// The deliverable is the list of quote posts in POSTS.json; this program
// copies that list into the output directory so the house can read it.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts: string[] };
if (!Array.isArray(data.posts) || data.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post URL");
}

for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X post URL: ${url}`);
  }
}

writeFileSync(join(outDir, "POSTS.json"), raw);
console.log(`wrote ${data.posts.length} post URLs to ${join(outDir, "POSTS.json")}`);

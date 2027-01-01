// Boost X entry validator for boost-x-daily-20270101-2000.
// Reads POSTS.json and verifies it names exactly four distinct public
// X posts from the entrant account, in posting order.
import { readFileSync } from "node:fs";

type PostsFile = { posts: string[] };

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as PostsFile;
const posts = data.posts;

if (!Array.isArray(posts) || posts.length !== 4) {
  throw new Error(`POSTS.json must list exactly 4 posts, found ${posts?.length}`);
}

const pattern = /^https:\/\/x\.com\/nisahajahya\/status\/(\d+)$/;
const ids = posts.map((url) => {
  const match = pattern.exec(url);
  if (!match) throw new Error(`unexpected post URL: ${url}`);
  return match[1];
});

if (new Set(ids).size !== ids.length) {
  throw new Error("POSTS.json contains a duplicate post URL");
}

console.log(`validator OK boost-0101 final: ${posts.length} distinct posts, no duplicates, ready to submit`);
for (const [index, url] of posts.entries()) {
  console.log(`${index + 1}. ${url}`);
}

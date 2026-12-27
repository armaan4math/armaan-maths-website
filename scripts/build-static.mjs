#!/usr/bin/env node
/**
 * Builds a plain static site into ./out — the easiest thing to drop on Cloudflare Pages
 * or GitHub Pages, with no server and no database.
 *
 * The /api routes are moved aside for the build because a static export cannot contain
 * them. Nothing is lost: the app stores progress on the device and "Sir" solves sums in
 * the browser, so every feature keeps working. Move them back afterwards automatically.
 *
 *   node scripts/build-static.mjs
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const api = "src/app/api";
const parked = "src/_api-not-used-when-static";

const restore = () => {
  if (existsSync(parked)) renameSync(parked, api);
};

process.on("SIGINT", () => {
  restore();
  process.exit(130);
});

if (existsSync(api)) renameSync(api, parked);

if (existsSync("out")) rmSync("out", { recursive: true, force: true });

const result = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "1" },
});

restore();

if (result.status !== 0) {
  console.error("\nStatic build failed. Your /api routes have been restored.");
  process.exit(result.status ?? 1);
}

// List every built file in the service worker so the whole app works offline.
const files = readdirSync("out", { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile())
  .map((e) => "/" + relative("out", join(e.parentPath, e.name)).split(sep).join("/"))
  .filter((f) => f !== "/sw.js")
  .map((f) => (f === "/index.html" ? "/" : f.replace(/\.html$/, "")));
const sw = readFileSync("out/sw.js", "utf8");
const version = createHash("sha1")
  .update(files.map((f) => f + statSync(join("out", f === "/" ? "index.html" : existsSync("out" + f) ? f : f + ".html")).size).join())
  .digest("hex").slice(0, 8);
writeFileSync("out/sw.js", sw
  .replace("const FILES = [];", `const FILES = ${JSON.stringify(files)};`)
  .replace("armaan-v1", `armaan-${version}`));

console.log(`
✅ Static site ready in ${join(process.cwd(), "out")}

Open it locally:      npx serve out -l 4188
Cloudflare Pages:     npx wrangler pages deploy out --project-name=armaan-maths
GitHub Pages:         copy the contents of out/ into your gh-pages branch
`);

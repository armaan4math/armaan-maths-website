import type { NextConfig } from "next";

// `node scripts/build-static.mjs` sets STATIC_EXPORT and produces the `out/` folder
// (plain HTML/CSS/JS for Cloudflare Pages or GitHub Pages). A normal `npm run build`
// keeps the Node server with its optional sync routes.
const staticBuild = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = staticBuild ? { output: "export" } : {};

export default nextConfig;

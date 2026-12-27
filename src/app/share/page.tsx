import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/Shell";
import { ShareTools } from "@/components/ShareTools";

export const metadata: Metadata = {
  title: "Share with Students | Maths with Armaan Sir",
  description:
    "Send the link, print a QR poster, publish the app to Cloudflare or GitHub, and hand out install steps.",
};

const PUBLISH = [
  {
    name: "Cloudflare Pages (free)",
    why: "Fastest public link, unlimited students, no server to manage.",
    steps: [
      "GitHub: push this folder as a repo",
      "Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git",
      "Build command: node scripts/build-static.mjs · Output dir: out · Node: 20",
      "Save and Deploy",
    ],
  },
  {
    name: "Vercel (free)",
    why: "Keeps the /api routes, so class progress can be stored centrally later.",
    steps: [
      "Push the folder to GitHub",
      "vercel.com → Add New → Project → import the repo",
      "Leave environment variables empty — the app works without a database",
      "Deploy",
    ],
  },
  {
    name: "GitHub Pages (free)",
    why: "Good if your school already uses GitHub.",
    steps: [
      "node scripts/build-static.mjs",
      "Push the contents of out/ to a gh-pages branch",
      "Repo → Settings → Pages → branch: gh-pages",
      "For a /repo/ sub-path set assetPrefix in next.config.ts",
    ],
  },
  {
    name: "No internet at all",
    why: "Hand it over on a pen drive or a shared phone.",
    steps: [
      "Run node scripts/build-static.mjs once on your laptop",
      "Copy the whole out/ folder to a pen drive",
      "Students open out/index.html in Chrome on any Windows laptop",
      "Or print the cheat sheets — every chapter prints to PDF",
    ],
  },
];

const FILES = [
  ["README.md", "Everything below, in writing"],
  ["scripts/build-static.mjs", "Builds the out/ folder for any static host"],
  ["wrangler.jsonc", "Lets “npx wrangler pages deploy” run with no flags"],
  [".github/workflows/deploy.yml", "Publishes automatically on every push"],
  ["public/sw.js", "The offline engine — caches pages, 3D labs and fonts"],
  [".gitignore", "Keeps node_modules and .env out of GitHub"],
  [".env.example", "Copy to .env only if you add a database"],
];

export default function SharePage() {
  return (
    <>
      <PageHeader
        emoji="📤"
        title="Share this with your students"
        cover="from-emerald-600 via-teal-500 to-sky-500"
      >
        <p className="max-w-2xl leading-relaxed">
          Send the link, print a QR poster for the class board, publish the app
          on a free permanent address, or hand out the offline copy. This page
          is built for teachers.
        </p>
      </PageHeader>

      <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-8">
        <div className="mt-6">
          <ShareTools />
        </div>

        <h2 className="mt-12 text-xl font-bold">
          Publish it anywhere — four ways
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {PUBLISH.map((p) => (
            <section
              key={p.name}
              className="rounded-2xl border border-stone-200 bg-white p-5"
            >
              <h3 className="font-bold">{p.name}</h3>
              <p className="mt-1 text-sm text-stone-600">{p.why}</p>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
                {p.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <h2 className="mt-10 text-xl font-bold">
          Files that make sharing work
        </h2>
        <ul className="mt-3 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
          {FILES.map(([name, note]) => (
            <li
              key={name}
              className="flex flex-wrap items-baseline gap-x-3 px-4 py-2.5 text-sm"
            >
              <code className="font-semibold text-indigo-700">{name}</code>
              <span className="text-stone-600">{note}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Link
            href="/share/handout"
            className="rounded-2xl border border-stone-200 p-4 hover:bg-stone-50"
          >
            <p className="font-bold">🖨️ One-page student handout</p>
            <p className="mt-1 text-sm text-stone-600">
              Print it or save as PDF and distribute in class — install steps
              for every phone.
            </p>
          </Link>
          <Link
            href="/download"
            className="rounded-2xl border border-stone-200 p-4 hover:bg-stone-50"
          >
            <p className="font-bold">📲 Offline install guide</p>
            <p className="mt-1 text-sm text-stone-600">
              What students tap on Windows, Android and iPhone.
            </p>
          </Link>
        </div>
      </div>
    </>
  );
}

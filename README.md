# Maths with Armaan Sir

Class 7 CBSE / Ganita Prakash study app — **Triangles (Ch 7)**, **Working with Fractions (Ch 8)**
and **Connecting the Dots (Part 2, Ch 5)**.

Story-first lessons · moveable 3D models · textbook Q&A · expected question bank · mock tests ·
rule-based doubt solver · cheat sheets · printable PDFs · **installable and fully offline**.

Built with **Next.js 16 + React 19 + TypeScript + Tailwind 4**. Optional PostgreSQL (Drizzle) for
class-wide progress. No database is required — every student's progress is stored on their own device.

---

## 1. Run it on your laptop

```bash
npm install
npm run build
npm start            # http://localhost:3000
```

## 2. Build plain files (recommended for Cloudflare Pages / GitHub Pages)

```bash
node scripts/build-static.mjs
```

That writes a complete static site into **`out/`** (`index.html`, every page, the 3D labs,
the service worker and icons — about 5 MB). The API folder is moved aside for the build and
put back afterwards; nothing is lost, because "Sir" solves sums in the browser and progress
lives in the device.

Preview it locally:

```bash
npx serve out -l 4188
```

## 3. Publish on Cloudflare Pages (free)

Option A — dashboard (no terminal):

1. Push this repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Framework preset: **None**. Build command: `node scripts/build-static.mjs`.
   Build output directory: **`out`**. Node version: **20 or newer**.
4. Save and Deploy. You get a permanent `https://<project>.pages.dev` link.

Option B — from your terminal:

```bash
npx wrangler login
npx wrangler pages deploy out --project-name=armaan-maths
```

## 4. Publish on GitHub Pages (free)

Push the contents of `out/` to a `gh-pages` branch, or enable the included workflow.
If your site is served from a sub-path (`https://user.github.io/repo/`), set
`baseUrl: "/repo"` and `assetPrefix: "/repo"` in `next.config.ts` before the static build.

## 5. GitHub Actions

`.github/workflows/deploy.yml` builds the static site on every push and can deploy to
Cloudflare Pages and GitHub Pages. Add these repository secrets to turn the Cloudflare job on:

| Secret | Where to get it |
| --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard → R2 / Pages → account id |
| `CLOUDFLARE_API_TOKEN` | dashboard → My Profile → API tokens → "Edit Cloudflare Workers" template |

## 6. Optional: keep class progress on a server

The app works without this. To also store progress centrally:

```bash
# .env
DATABASE_URL=postgresql://user:pass@host:5432/dbname
npx drizzle-kit push     # creates tables: progress, attempts, tutor_messages
```

`GET /api/health` then reports `{"ok":true,"database":true}`.

## 7. Hand it to students

Open the app → sidebar → **📤 Share with Students**: copy the link, send a one-tap
WhatsApp / Telegram message, show the QR code, and print the **one-page student handout**
at `/share/handout` (QR + install steps for Android, iPhone and Windows).

All teaching text, buttons and tutor replies are in English. The question matchers still
understand Hindi words (like `banega`, `sawaal`), so a student typing Hindi still gets help.

For offline use, tell them: open the link once → **⋮ → Install app** → inside the app,
**📲 Download → Save ALL for offline**. After that, no internet needed.

---

## Files worth knowing

| Path | What it is |
| --- | --- |
| `src/app/` | Pages: home, three chapters, bank, mock, tutor, cheatsheet, planner, download, share, share/handout |
| `src/content/` | All lessons, diagrams and questions (edit these to change teaching text) |
| `src/lib/` | Maths engine, rule-based tutor, types |
| `src/components/three/` | The 3D labs (React Three Fiber) |
| `src/components/StudyProvider.tsx` | Device-first progress + optional server sync |
| `public/sw.js` | Offline caching engine |
| `scripts/build-static.mjs` | Makes the `out/` folder for any static host |
| `wrangler.jsonc` | Cloudflare config for `wrangler pages deploy` |

## About `requirements.txt`, `app.py`, `main.py`

Those files belong to **Python** projects. This app is **TypeScript / Next.js**, so it uses
`package.json`, `next.config.ts` and `src/` instead. Adding a fake `app.py` would not run
anything. If you specifically want a Python version of this app, that is a rewrite — ask and
I can build one.

## Checks before publishing

```bash
npx next typegen && npm exec tsc -- --noEmit && npm run build && node scripts/build-static.mjs
```

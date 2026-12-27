"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import QRCode from "qrcode";

const noSubscribe = () => () => {};
/** The link is only known in the browser, so read it as an external store (no hydration guess). */
const useClientUrl = () => useSyncExternalStore(noSubscribe, () => window.location.origin + "/", () => "");

const MESSAGE = (url: string) =>
  `Class 7 Maths — Triangles, Fractions & Data 📐\n3D labs, practice questions and a doubt solver. It works offline too.\nOpen this: ${url}\n\nPhone: Chrome menu ⋮ → "Install app" (or Add to Home screen)\nLaptop: menu ⋮ → Apps → Install this site as an app\nThen inside the app: Download → "Save ALL for offline" (once, while you have internet)`;

const COMMANDS = `git init && git add -A && git commit -m "Maths with Armaan Sir"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/armaan-maths.git
git push -u origin main

# then publish to Cloudflare Pages
node scripts/build-static.mjs
npx wrangler login
npx wrangler pages deploy out --project-name=armaan-maths`;

export function ShareTools() {
  const url = useClientUrl();
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState("");

  useEffect(() => {
    if (!url) return;
    QRCode.toDataURL(url, { margin: 1, width: 640, color: { dark: "#1e293b", light: "#ffffff" } })
      .then(setQr)
      .catch(() => setQr(""));
  }, [url]);

  const copy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 2200);
    } catch {
      setCopied("Copying was blocked — long-press the text and copy it by hand.");
      setTimeout(() => setCopied(""), 3500);
    }
  };

  const encoded = encodeURIComponent(MESSAGE(url));

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm print:border-0 print:shadow-none">
        <h2 className="font-bold">1️⃣ Your app link</h2>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <code className="min-w-0 flex-1 break-all rounded-lg bg-stone-100 px-3 py-2 text-sm">{url || "loading…"}</code>
          <button type="button" onClick={() => copy("Link", url)} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white">
            📋 Copy link
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={`https://wa.me/?text=${encoded}`} target="_blank" rel="noreferrer" className="rounded-lg bg-[#25D366] px-4 py-2 text-sm font-bold text-white">
            💬 Send to a WhatsApp group
          </a>
          <a href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encoded}`} target="_blank" rel="noreferrer" className="rounded-lg bg-[#229ED9] px-4 py-2 text-sm font-bold text-white">
            ✈️ Telegram
          </a>
          <a href={`mailto:?subject=Class 7 Maths app&body=${encoded}`} className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-bold">
            ✉️ Email
          </a>
        </div>
        <button type="button" onClick={() => copy("Message", MESSAGE(url))} className="mt-3 text-sm font-semibold text-indigo-700 underline">
          Copy the full message (link + install steps)
        </button>
        {copied && (
          <p role="status" className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            Copied ✅ — now paste it anywhere.
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm print:border-0 print:shadow-none">
        <h2 className="font-bold">2️⃣ QR code — project it on the board, or print a poster</h2>
        <div className="mt-3 flex flex-wrap items-center gap-5">
          {qr ? (
            /* eslint-disable-next-line @next/next/no-img-element -- the QR is a data URL made in the browser */
            <img src={qr} alt={`QR code that opens ${url}`} width={190} height={190} className="rounded-xl border border-stone-200 bg-white p-1" />
          ) : (
            <div className="grid h-48 w-48 place-items-center rounded-xl border border-dashed border-stone-300 text-sm text-stone-500">Making the QR code…</div>
          )}
          <div className="space-y-2 text-sm">
            <p>
              Students scan this with their phone camera → the app opens → <b>⋮ → Install app</b>.
            </p>
            <button type="button" onClick={() => window.print()} className="rounded-lg bg-stone-900 px-4 py-2 font-bold text-white print:hidden">
              🖨️ Print the QR poster
            </button>
          </div>
        </div>
        <div className="mt-4 hidden border-t border-stone-300 pt-4 text-center print:block">
          <p className="text-2xl font-bold">Maths with Armaan Sir</p>
          <p className="mt-1 break-all">{url}</p>
          <p className="mt-1 text-sm">Class 7 · Ganita Prakash · Triangles, Fractions, Data · works offline</p>
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="font-bold">3️⃣ Reaching 30 students in one go</h2>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm">
          <li>Open this page and press <b>Send to a WhatsApp group</b> — paste it into your class group.</li>
          <li>Students open the link, then tap <b>⋮ → Install app</b> (iPhone: <b>Share → Add to Home Screen</b>).</li>
          <li>Inside the app they open <b>Download</b> and press <b>Save ALL for offline</b> — once, with internet.</li>
          <li>From then on no network is needed. Not even on exam day.</li>
        </ol>
        <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
          ⚠️ Each student&apos;s progress is saved on their own device. To carry the same progress between a phone and a laptop, use the same browser
          profile on both, or host this app with a database so the class can be tracked centrally.
        </p>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="font-bold">4️⃣ Put it online yourself (copy these commands)</h2>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-stone-900 p-4 text-xs leading-relaxed text-stone-100">
          <code>{COMMANDS}</code>
        </pre>
        <button type="button" onClick={() => copy("Commands", COMMANDS)} className="mt-3 rounded-lg border border-stone-300 px-4 py-2 text-sm font-bold">
          📋 Copy the commands
        </button>
        <p className="mt-3 text-sm text-stone-600">
          Prefer clicking? <span className="font-semibold">README.md</span> lists Cloudflare Pages, Vercel, GitHub Pages and the fully offline
          pen-drive method, step by step.
        </p>
      </section>
    </div>
  );
}

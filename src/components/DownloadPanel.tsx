"use client";

import { useCallback, useEffect, useState } from "react";
import { OFFLINE_CACHE } from "@/lib/local";
import { useStandalone } from "./OfflineKit";

// Every page of the app, including each chapter tab (the 3D labs live behind ?tab=lab).
const PAGES = [
  "/",
  "/chapter/triangles",
  "/chapter/triangles?tab=lab",
  "/chapter/triangles?tab=qa",
  "/chapter/fractions",
  "/chapter/fractions?tab=lab",
  "/chapter/fractions?tab=qa",
  "/chapter/data",
  "/chapter/data?tab=lab",
  "/chapter/data?tab=qa",
  "/tutor",
  "/bank",
  "/mock",
  "/cheatsheet",
  "/planner",
  "/resources",
  "/download",
  "/share",
  "/share/handout",
];

const fmtBytes = (n: number) =>
  n > 1024 * 1024
    ? `${(n / 1024 / 1024).toFixed(1)} MB`
    : `${Math.round(n / 1024)} KB`;

export function DownloadPanel() {
  const installed = useStandalone();
  const [canInstall, setCanInstall] = useState(false);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState("");
  const [saved, setSaved] = useState<{ count: number; bytes: number } | null>(
    null,
  );
  const [note, setNote] = useState("");
  const [swOk, setSwOk] = useState<boolean | null>(null);
  // Read after mount: the server has no idea whether this device is online.
  const [online, setOnline] = useState<boolean | null>(null);

  useEffect(() => {
    const on = () => setCanInstall(true);
    window.addEventListener("app-installable", on);
    // Read the browser's stored install offer and the engine state once the page is on screen.
    const t = setTimeout(() => {
      setCanInstall(!!window.__installPrompt);
      setOnline(navigator.onLine !== false);
      const ready =
        "serviceWorker" in navigator
          ? navigator.serviceWorker.ready
          : Promise.reject(new Error("no sw"));
      ready.then(
        () => setSwOk(true),
        () => setSwOk(false),
      );
    }, 0);
    return () => {
      clearTimeout(t);
      window.removeEventListener("app-installable", on);
    };
  }, []);

  // Re-measure what is already on the device.
  const measure = useCallback(async () => {
    if (!("caches" in window)) return;
    const cache = await caches.open(OFFLINE_CACHE);
    const keys = await cache.keys();
    let bytes = 0;
    for (const k of keys) {
      const res = await cache.match(k);
      bytes +=
        Number(res?.headers.get("content-length") ?? 0) ||
        (await res
          ?.blob()
          ?.then((b) => b.size)
          .catch(() => 0)) ||
        0;
    }
    setSaved({ count: keys.length, bytes });
  }, []);

  useEffect(() => {
    const t = setTimeout(() => void measure(), 0);
    return () => clearTimeout(t);
  }, [measure]);

  const install = async () => {
    const prompt = window.__installPrompt;
    if (!prompt) {
      setNote(
        installed
          ? "The app is already installed 🎉"
          : "This browser is not showing an Install button — use the steps below instead (Chrome or Edge work best).",
      );
      return;
    }
    await prompt.prompt();
    const choice = await prompt.userChoice.catch(() => ({
      outcome: "dismissed",
    }));
    setNote(
      choice.outcome === "accepted"
        ? "Installed! It will now work without internet too 💪"
        : "No problem — you can install it any time.",
    );
  };

  /**
   * Stores every page on the device. The hidden iframe pass matters most: it actually
   * opens each page so the browser requests the lazy chunks (3D labs, KaTeX fonts) that
   * the page HTML alone does not list. After this, the app runs with no network at all.
   */
  const saveOffline = async () => {
    if (!("caches" in window) || !swOk)
      return setNote(
        "Reload this page once — the offline engine is starting up.",
      );
    setBusy(true);
    setNote("");
    const cache = await caches.open(OFFLINE_CACHE);
    let pages = 0;

    for (let i = 0; i < PAGES.length; i++) {
      const url = PAGES[i];
      setStep(`Saving pages… ${i + 1}/${PAGES.length}`);
      try {
        const res = await fetch(url);
        if (res.ok) {
          await cache.put(url, res.clone());
          pages++;
        }
      } catch {
        /* one failed page must not stop the rest */
      }
    }

    for (let i = 0; i < PAGES.length; i++) {
      setStep(`Saving 3D labs and fonts… ${i + 1}/${PAGES.length}`);
      await new Promise<void>((resolve) => {
        const frame = document.createElement("iframe");
        frame.setAttribute("aria-hidden", "true");
        frame.style.cssText =
          "position:fixed;width:1px;height:1px;border:0;opacity:0;pointer-events:none";
        frame.src = PAGES[i];
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          frame.remove();
          resolve();
        };
        const timer = setTimeout(finish, 4000);
        frame.onload = () =>
          setTimeout(() => (clearTimeout(timer), finish()), 1200);
        document.body.appendChild(frame);
      });
    }

    // Anything else this device has already loaded (icons, KaTeX fonts, chunks).
    const assets = new Set<string>();
    for (const e of performance.getEntriesByType("resource")) {
      const u = new URL(e.name);
      if (u.origin === location.origin && !u.pathname.startsWith("/api/"))
        assets.add(u.pathname);
    }
    let files = 0;
    const list = [...assets];
    for (let i = 0; i < list.length; i++) {
      if (i % 30 === 0) setStep(`Saving files… ${i}/${list.length}`);
      try {
        await cache.add(list[i]);
        files++;
      } catch {
        /* a missing file is not worth stopping for */
      }
    }

    setStep("");
    setBusy(false);
    await measure();
    setNote(
      `✅ ${pages} pages and ${files} extra files are now on this device. The whole app will run even with the internet switched off.`,
    );
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={install}
            className="rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white shadow hover:bg-indigo-500 disabled:opacity-50"
            disabled={busy}
          >
            📲{" "}
            {installed ? "App installed ✓" : "Install App (Windows / Android)"}
          </button>
          <button
            type="button"
            onClick={saveOffline}
            disabled={busy}
            className="rounded-xl border-2 border-indigo-600 px-5 py-3 font-bold text-indigo-700 hover:bg-indigo-50 disabled:opacity-50"
          >
            {busy ? "Saving…" : "⬇️ Save ALL for offline"}
          </button>
        </div>

        {busy && (
          <p role="status" className="mt-3 text-sm text-stone-600">
            {step}
          </p>
        )}
        {note && (
          <p
            role="status"
            className="mt-3 rounded-lg bg-stone-100 px-3 py-2 text-sm"
          >
            {note}
          </p>
        )}

        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div className="rounded-lg bg-stone-50 p-3">
            <dt className="text-stone-500">Offline engine</dt>
            <dd className="font-bold">
              {swOk === null
                ? "starting…"
                : swOk
                  ? "✅ Active"
                  : "❌ Not started — reload this page"}
            </dd>
          </div>
          <div className="rounded-lg bg-stone-50 p-3">
            <dt className="text-stone-500">Saved on device</dt>
            <dd className="font-bold">
              {saved
                ? `${saved.count} files · ${fmtBytes(saved.bytes)}`
                : "counting…"}
            </dd>
          </div>
          <div className="rounded-lg bg-stone-50 p-3">
            <dt className="text-stone-500">Internet right now</dt>
            <dd className="font-bold">
              {online === null
                ? "checking…"
                : online
                  ? "🟢 connected"
                  : "🟡 offline"}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-sm text-stone-500">
          After pressing <b>“Save ALL for offline”</b>, switch the internet off
          and open the app again — every chapter, 3D lab, question and
          Sir&apos;s tutor still works.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-stone-200 bg-white p-5">
          <h2 className="font-bold">💻 Windows laptop / PC</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-stone-700">
            <li>Open this page in Chrome or Edge (internet is needed once).</li>
            <li>
              Press <b>Install App</b> above. If it is missing, use menu{" "}
              <b>⋮ → Apps → Install this site as an app</b>.
            </li>
            <li>
              The <b>Maths with Armaan Sir</b> icon appears on the Desktop and
              in the Start Menu — double-click it to open the app, not a browser
              tab.
            </li>
            <li>
              Then press <b>Save ALL for offline</b>. From now on it works with
              no internet at all.
            </li>
          </ol>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-5">
          <h2 className="font-bold">📱 Android</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-stone-700">
            <li>
              Open the page in Chrome → <b>⋮ → Install app</b> (or{" "}
              <b>Add to Home screen</b>).
            </li>
            <li>Tap the new home-screen icon — the app opens full screen.</li>
            <li>
              Press <b>Save ALL for offline</b>, then test it with the internet
              switched off.
            </li>
          </ol>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-5">
          <h2 className="font-bold">🍎 iPhone / iPad (Safari)</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-stone-700">
            <li>
              Open the page in Safari and scroll through each chapter once, so
              the app stores them on the device.
            </li>
            <li>
              Tap <b>Share (⬆️) → Add to Home Screen</b>.
            </li>
            <li>
              Open it from the home-screen icon. Pages you have visited load
              even with no internet.
            </li>
          </ol>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-5">
          <h2 className="font-bold">📄 Simplest of all: a PDF</h2>
          <p className="mt-2 text-sm text-stone-700">
            If you prefer paper, the <b>Cheat Codes</b> page and the end of
            every chapter have a <b>Print / Save as PDF</b> button — the whole
            chapter becomes a PDF that opens on any phone with no internet.
          </p>
        </section>
      </div>
    </div>
  );
}

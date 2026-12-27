import type { Metadata } from "next";
import { DownloadPanel } from "@/components/DownloadPanel";
import { PageHeader } from "@/components/Shell";

export const metadata: Metadata = {
  title: "Download the App — Works Offline | Maths with Armaan Sir",
  description: "Install this app on a laptop or phone and study all three chapters with no internet at all.",
};

export default function DownloadPage() {
  return (
    <>
      <PageHeader emoji="📲" title="Download the app — study with no internet, forever" cover="from-indigo-600 via-violet-500 to-rose-400">
        <p className="max-w-2xl leading-relaxed">
          No network on exam morning? That is no problem. This app installs like a normal app on your laptop or phone, and every lesson, 3D lab,
          question and doubt solver keeps working offline.
        </p>
      </PageHeader>

      <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-8">
        <div className="mt-5 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
          <b>The honest part:</b> this app is built with web technology, so it has no <b>.exe</b> file. Instead you use the browser&apos;s{" "}
          <b>“Install app”</b> — the result is exactly the same: an icon on your desktop or home screen, the app opens in its own window, and it runs
          with the internet switched off. One button below does it.
        </div>

        <div className="mt-6">
          <DownloadPanel />
        </div>

        <h2 className="mt-10 text-xl font-bold">What works offline</h2>
        <ul className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
          {[
            "All three chapters: stories, concepts and cheat codes",
            "The 3D labs — triangles, fraction slab, dot plots",
            "Textbook Q&A and the expected question bank",
            "Sir the tutor (sums, angles, mean and median — all rules live in the app)",
            "Mock tests and scores, with the timer",
            "Study plan and progress — saved on the device",
            "Print / Save as PDF for every chapter",
            "Search (Ctrl K) — the whole index is inside the app",
          ].map((t) => (
            <li key={t} className="rounded-lg bg-stone-50 px-3 py-2">
              ✅ {t}
            </li>
          ))}
        </ul>

        <h2 className="mt-8 text-xl font-bold">One student, two devices?</h2>
        <p className="mt-2 text-sm text-stone-700">
          Progress is tied to a random <b>device code</b> stored in the browser. If a student wants the same progress on a phone and a laptop, open
          both with the internet on and the server copy will reach each one. Full offline mode always uses the device&apos;s own data, so nothing is
          lost.
        </p>

        <p className="mt-8 rounded-2xl bg-stone-900 px-4 py-3 text-sm text-white">
          💡 Best plan: install it today, press <b>“Save ALL for offline”</b>, then switch the Wi-Fi off for two minutes and test it. Zero network
          tension on exam day.
        </p>
      </div>
    </>
  );
}

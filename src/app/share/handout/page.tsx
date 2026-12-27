import type { Metadata } from "next";
import Link from "next/link";
import { HandoutQR } from "@/components/HandoutQR";
import { PageHeader } from "@/components/Shell";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Student Handout | Maths with Armaan Sir",
  description:
    "A one-page printable sheet with the link, QR code and install steps for every phone.",
};

export default function HandoutPage() {
  return (
    <>
      <PageHeader
        emoji="🖨️"
        title="One-page handout for students"
        cover="from-slate-700 via-slate-600 to-slate-500"
      >
        <p className="max-w-2xl leading-relaxed">
          Print this sheet (or save it as a PDF) and hand it out in class. It
          has the link, the QR code and exactly what to tap, on every phone.
        </p>
      </PageHeader>

      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-8">
        <div className="mt-6 print:hidden">
          <PrintButton />
        </div>

        <div className="mt-5 rounded-2xl border-2 border-stone-300 p-6 print:border-stone-400">
          <h1 className="text-3xl font-bold">
            Maths with Armaan Sir — Class 7
          </h1>
          <p className="mt-1 text-stone-600">
            Triangles · Fractions · Data · use it with or without internet
          </p>

          <div className="mt-5 grid gap-6 sm:grid-cols-[200px_minmax(0,1fr)]">
            <div className="text-center">
              <div className="rounded-xl border border-stone-300 p-2">
                <HandoutQR />
              </div>
              <p className="mt-2 text-sm text-stone-500">
                Scan with any phone camera
              </p>
            </div>

            <ol className="list-decimal space-y-2 pl-5 text-[15px]">
              <li>
                <b>Open the link</b> in Chrome (Android / laptop) or Safari
                (iPhone). One internet connection is needed the first time only.
              </li>
              <li>
                <b>Install the app.</b>
                <div className="mt-1 space-y-0.5 text-sm text-stone-700">
                  <p>
                    • Android / laptop: Chrome menu <b>⋮</b> →{" "}
                    <b>Install app</b> (or Apps → Install this site as an app)
                  </p>
                  <p>
                    • iPhone / iPad: Safari <b>Share</b> button <b>⬆️</b> →{" "}
                    <b>Add to Home Screen</b>
                  </p>
                </div>
              </li>
              <li>
                Open the new home-screen icon, go to <b>Download</b> and press{" "}
                <b>Save ALL for offline</b>. This stores every chapter, 3D lab
                and question on your device.
              </li>
              <li>
                Switch your internet off and open the app to check — everything
                still works. Your progress is saved on the phone itself.
              </li>
            </ol>
          </div>

          <div className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
            <div className="rounded-xl bg-stone-100 p-4">
              <p className="font-bold">Daily routine before the exam</p>
              <p className="mt-1">
                1 lesson → its 3D lab → 5 questions → tick it as done. One
                chapter in 3 days, revision on day 4.
              </p>
            </div>
            <div className="rounded-xl bg-stone-100 p-4">
              <p className="font-bold">Stuck on a sum?</p>
              <p className="mt-1">
                Open <b>Ask Sir</b> and type it exactly: <code>3/4 ÷ 2/5</code>,{" "}
                <code>can 4, 5, 8 make a triangle?</code>,{" "}
                <code>mean median of 3, 8, 10, 5</code>
              </p>
            </div>
          </div>

          <p className="mt-5 border-t border-stone-300 pt-3 text-center text-sm text-stone-600">
            No password and no sign-in needed. Do not clear the browser data —
            that is where your progress lives.
          </p>
        </div>

        <p className="mt-6 text-sm print:hidden">
          <Link
            href="/share"
            className="font-semibold text-indigo-700 underline"
          >
            ← Back to the teacher share page
          </Link>
        </p>
      </div>
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { tasks } from "@/content/extras";
import { examDays } from "./Dashboard";
import { useStudy } from "./StudyProvider";

export function Planner() {
  const { done, mark } = useStudy();
  const [plan, setPlan] = useState<{ days: number; start: number } | null>(null);
  useEffect(() => setPlan({ days: examDays().days, start: Date.now() }), []);
  if (!plan) return <p className="mt-5 text-stone-500">Building your plan…</p>;

  // Keep the last day before the exam free for light revision.
  const studyDays = Math.max(1, Math.min(plan.days - 1, tasks.length));
  const buckets = Array.from({ length: studyDays }, (_, d) =>
    tasks.slice(Math.round((d * tasks.length) / studyDays), Math.round(((d + 1) * tasks.length) / studyDays)),
  );
  const label = (offset: number) => new Date(plan.start + offset * 86_400_000).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  const completed = tasks.filter((t) => done.has(`task:${t.id}`)).length;

  return (
    <div className="mt-5">
      <p className="rounded-lg bg-indigo-50 p-4">
        <b>{plan.days} days</b> left · {completed}/{tasks.length} tasks done. The plan is built from today; any task left over movescha hua dikhega.
      </p>
      <div className="mt-4 space-y-3">
        {buckets.map((bucket, d) => (
          <div key={d} className="rounded-xl border border-stone-200 p-4">
            <p className="font-bold">
              Day {d + 1} <span className="text-sm font-normal text-stone-500">· {label(d)} · ~{bucket.reduce((s, t) => s + t.mins, 0)} min</span>
            </p>
            {bucket.map((t) => (
              <div key={t.id} className="mt-2 flex items-center gap-2">
                <input type="checkbox" id={t.id} checked={done.has(`task:${t.id}`)} onChange={(e) => mark(`task:${t.id}`, e.target.checked)} className="h-4 w-4 accent-emerald-600" />
                <label htmlFor={t.id} className={`flex-1 ${done.has(`task:${t.id}`) ? "text-stone-400 line-through" : ""}`}>{t.title}</label>
                <Link href={t.href} className="text-sm font-semibold text-indigo-700">Open →</Link>
              </div>
            ))}
          </div>
        ))}
        {plan.days > 1 && (
          <div className="rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 p-4">
            <b>One day before the exam ({label(plan.days - 1)}):</b> only cheat codes and your own mistakes. Pack your compass, ruler and protractor. Sleep 8 hours 😴
          </div>
        )}
        <div className="rounded-xl bg-emerald-50 p-4"><b>6 Jan — Exam day:</b> Do the easy questions first, keep your rough work at the side, and never forget the units. All the best! 🌟</div>
      </div>
    </div>
  );
}

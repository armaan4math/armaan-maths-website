import { Planner } from "@/components/Planner";
import { PageHeader } from "@/components/Shell";

export default function PlannerPage() {
  return (
    <>
      <PageHeader emoji="🗓️" title="Study Plan (6 Jan tak)" cover="from-teal-500 via-emerald-500 to-lime-400">
        <p>Small tasks, day by day. Tick them off — your progress is saved.</p>
      </PageHeader>
      <div className="mx-auto max-w-4xl px-4 pb-20 sm:px-8">
        <Planner />
      </div>
    </>
  );
}

import { QuestionBank } from "@/components/Practice";
import { PageHeader } from "@/components/Shell";

export default function BankPage() {
  return (
    <>
      <PageHeader emoji="🎯" title="Expected Questions" cover="from-rose-500 via-red-500 to-orange-400">
        <p>Every question shows where it really came from.</p>
        <p className="mt-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
          The honest truth: Ganita Prakash is a new book (from 2025-26), so no ten-year “previous year” bank exists for it yet. Questions tagged “🏫 Real 2025-26 annual papers” come from school papers published on abhyas.co.in (link under Resources); the rest are textbook or practice questions. The “🔥 Must do” flag is our estimate, not a guarantee.
        </p>
      </PageHeader>
      <div className="mx-auto max-w-4xl px-4 pb-20 sm:px-8">
        <QuestionBank />
      </div>
    </>
  );
}

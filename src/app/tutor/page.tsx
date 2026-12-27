import { PageHeader } from "@/components/Shell";
import { TutorChat } from "@/components/TutorChat";

export default function TutorPage() {
  return (
    <>
      <PageHeader emoji="🤖" title="Ask Sir" cover="from-fuchsia-500 via-violet-500 to-indigo-500">
        <p>Type a sum and get every step. You can also ask Sir for a quick quiz.</p>
      </PageHeader>
      <div className="mx-auto max-w-4xl px-4 pb-10 sm:px-8">
        <TutorChat />
      </div>
    </>
  );
}

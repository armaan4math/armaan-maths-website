import { Dashboard } from "@/components/Dashboard";
import { PageHeader } from "@/components/Shell";

export default function HomePage() {
  return (
    <>
      <PageHeader
        emoji="🌟"
        title="Welcome, champion — let's make these three chapters your strongest"
        cover="from-violet-600 via-indigo-500 to-sky-400"
      >
        <p className="max-w-2xl leading-relaxed">
          Class 7 Ganita Prakash · <b>Triangles</b>, <b>Fractions</b> and <b>Data</b>. One small idea at a time, a 3D model you can move, one easy
          example, one cheat code. Slow is fine — stopping is not. Your exam day is going to feel easy. 💪
        </p>
      </PageHeader>
      <Dashboard />
    </>
  );
}

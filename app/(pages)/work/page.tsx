import Navbar from "@/app/src/components/Navbar";
import Projects from "@/app/src/components/Projects";
import PageWrapper from "@/app/src/components/PageWrapper";

export default function WorkPage() {
  return (
    <PageWrapper>
      <main className="min-h-screen bg-slate-950 text-slate-100">
        <Navbar />
        <Projects />
      </main>
    </PageWrapper>
  );
}
import Navbar from "@/app/src/components/Navbar";
import Hero from "@/app/src/components/Hero";
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <Hero />
    </main>
  );
}
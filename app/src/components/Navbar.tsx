"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `transition ${
      pathname === path
        ? "text-blue-500 font-bold"
        : "hover:text-blue-400 text-slate-300"
    }`;

  return (
    <nav className="fixed top-0 w-full bg-slate-900/60 backdrop-blur-xl border-b border-slate-800 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-500">RC</h1>

        <ul className="flex gap-6 text-sm font-medium">
          <li><Link href="/" className={linkClass("/")}>Home</Link></li>
          <li><Link href="/work" className={linkClass("/work")}>Projects</Link></li>
          <li><Link href="/about" className={linkClass("/about")}>About</Link></li>
          <li><Link href="/contact" className={linkClass("/contact")}>Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
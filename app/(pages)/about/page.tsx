"use client";

import Navbar from "@/app/src/components/Navbar";
import Image from "next/image";
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <div className="pt-24 max-w-6xl mx-auto px-6 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="flex justify-center md:justify-start">
            <div className="w-64 h-80 md:w-80 md:h-[420px] rounded-xl overflow-hidden border border-slate-800 shadow-xl">
              <Image
                src="/11.jpg"
                alt="Profile"
                width={200}
                height={200}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-bold text-blue-500 mb-4">
              About Me
            </h1>

            <p className="text-slate-300 leading-relaxed mb-4">
              I am a passionate Front-End Developer focused on building clean,
              responsive, and user-friendly web applications.
            </p>

            <p className="text-slate-400 leading-relaxed">
              I specialize in modern technologies like React, TypeScript, and Next.js.
              I enjoy turning complex problems into simple, beautiful, and intuitive designs.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h2 className="text-xl font-bold mb-4 text-purple-400">
              Skills
            </h2>

            <ul className="list-disc list-inside text-slate-300 space-y-2">
              <li>React</li>
              <li>TypeScript</li>
              <li>Next.js</li>
            </ul>
          </div>
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h2 className="text-xl font-bold mb-4 text-blue-400">
              Certifications
            </h2>

            <ul className="space-y-3 text-slate-300">
              <li>
                <span className="font-semibold">Meta Front-End Developer</span> – Coursera (2024)
              </li>
              <li>
                <span className="font-semibold">JavaScript Algorithms</span> – FreeCodeCamp (2023)
              </li>
              <li>
                <span className="font-semibold">AWS Cloud Practitioner</span> – AWS (2023)
              </li>
            </ul>
          </div>

        </div>

      </div>
    </main>
  );
}
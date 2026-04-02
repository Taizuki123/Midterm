import Link from 'next/link';
import Image from 'next/image';

const projects = [
  {
    title: "E-Commerce Dashboard",
    tech: "React • Node.js",
    desc: "A dashboard allowing clients to track inventory and sales metrics.",
    color: "bg-blue-500",
    link: "https://e-commerce1-swart.vercel.app/",
    image: "/2.png"
  },
  {
    title: "Travel-Mate",
    tech: "Figma • Next.js",
    desc: "Let AI makes your Itinerary Plan",
    color: "bg-purple-500",
    link: "dribble.com",
    image: "/1.png"
  },
  {
    title: "FCFS CPU Scheduling",
    tech: "Next • Algorithms",
    desc: "A live simulation of the First-Come First-Serve operating system scheduling algorithm.",
    color: "bg-emerald-500",
    link: "/fcfs",
    image: "/fcfs-bg.png"
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12 text-blue-500">Featured Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, index) => {
          const isInternal = project.link?.startsWith('/');

          return (
            <div
              key={index}
              className="bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700 flex flex-col transition duration-300 hover:-translate-y-2"
            >

              <div className="h-48 w-full relative overflow-hidden bg-slate-900">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className={`h-full w-full ${project.color} opacity-80 flex items-center justify-center`}>
                    <span className="text-4xl text-white/50 font-bold">{project.title.charAt(0)}</span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2 text-blue-400">{project.title}</h3>
                  <span className="text-xs text-blue-400 font-mono mb-4 block">{project.tech}</span>
                  <p className="text-slate-300 text-sm mb-4">{project.desc}</p>
                </div>

                {project.link && (
                  <Link
                    href={project.link}
                    target={isInternal ? "_self" : "_blank"}
                    rel={isInternal ? "" : "noopener noreferrer"}
                    className="mt-4 inline-block text-center bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition"
                  >
                    Visit Project
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">


        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hello, I&apos{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
              Rovic Cortes
            </span>
          </h1>

          <p className="text-lg text-slate-400 mb-8 max-w-lg mx-auto md:mx-0">
            A Creative Developer building digital products that solve real problems
            with clean code and modern UI.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/resume.pdf"
              download="Rovic_Cortes_Resume.pdf"
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-lg font-bold transition"
            >
              Download CV
            </a>
          </div>
        </div>


        <div className="flex justify-center md:justify-end">
          <div className="relative w-52 h-52 md:w-72 md:h-72">

            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 blur-2xl opacity-40 rounded-full"></div>


            <Image
              src="/11.jpg"
              alt="Profile"
              width={200}
              height={200}
              className="relative w-full h-full object-cover rounded-full border-4 border-slate-800 shadow-xl"
            />
          </div>
        </div>

      </div>
    </section>
  );
} 
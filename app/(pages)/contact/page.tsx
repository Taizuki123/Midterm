import Navbar from "@/app/src/components/Navbar";
import { FaFacebookF, FaInstagram, FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <section className="bg-slate-950 text-slate-100 py-20 px-4 min-h-[80vh]">
        <div className="max-w-6xl mx-auto bg-slate-800 rounded-xl shadow-lg flex flex-col md:flex-row overflow-hidden border border-slate-700">
          <div className="md:w-1/2 p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-700">
            <div>
              <h2 className="text-3xl font-bold text-blue-500 mb-4">Get in Touch</h2>
              <p className="text-slate-300 mb-6">
                I&apos;d love to hear from you! Whether you have a project idea, a question, or just want to say hello, feel free to reach out.
              </p>
            </div>
            <div className="flex space-x-4 mt-6">
              <a href="https://facebook.com/shimorukiminoe" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-500 transition text-xl">
                <FaFacebookF />
              </a>
              <a href="https://instagram.com/rovicortes1" target="_blank" rel="noopener noreferrer" className="text-white hover:text-pink-500 transition text-xl">
                <FaInstagram />
              </a>
              <a href="https://github.com/Taizuki123" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-400 transition text-xl">
                <FaGithub />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition text-xl">
                <FaLinkedinIn />
              </a>
            </div>
          </div>
          <div className="md:w-1/2 p-8">
            <h2 className="text-3xl font-bold text-blue-500 mb-6">Contact Me</h2>
            <form className="flex flex-col space-y-4">
              <input
                type="email"
                placeholder="Email"
                className="p-3 rounded border border-slate-700 bg-slate-900 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="text"
                placeholder="Contact #"
                className="p-3 rounded border border-slate-700 bg-slate-900 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <textarea
                placeholder="Message"
                rows={5}
                className="p-3 rounded border border-slate-700 bg-slate-900 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded transition"
              >
                Submit
              </button>
            </form>
          </div>

        </div>
      </section>
    </>
  );
}
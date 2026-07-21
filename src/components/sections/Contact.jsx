import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiEye, FiDownload } from "react-icons/fi";
import { RevealOnScroll } from "../RevealOnScroll";

export const Contact = () => {
  const LINKEDIN_URL =
    "https://www.linkedin.com/in/khushi-datta-251766279/";

  const GITHUB_URL = "https://github.com/Khushi-1-7";

  const RESUME_PATH = "/resume.pdf";

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>

          <p className="text-gray-400 mb-10">
            Feel free to connect with me through LinkedIn, check out my projects
            on GitHub, or view/download my resume.
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-10">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-lg border border-white/10 bg-white/5 hover:bg-blue-500/10 hover:border-blue-500 transition"
            >
              <FaLinkedin size={22} />
              <span>LinkedIn</span>
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-lg border border-white/10 bg-white/5 hover:bg-blue-500/10 hover:border-blue-500 transition"
            >
              <FaGithub size={22} />
              <span>GitHub</span>
            </a>
          </div>

          {/* Resume Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={RESUME_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-blue-500 px-6 py-3 rounded-lg text-white hover:bg-blue-600 transition"
            >
              <FiEye size={20} />
              View Resume
            </a>

            <a
              href={RESUME_PATH}
              download
              className="flex items-center justify-center gap-2 border border-blue-500 text-blue-400 px-6 py-3 rounded-lg hover:bg-blue-500 hover:text-white transition"
            >
              <FiDownload size={20} />
              Download Resume
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
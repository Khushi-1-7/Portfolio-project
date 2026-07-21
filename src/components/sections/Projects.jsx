import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <div className="max-w-5xl mx-auto px-4">
        <RevealOnScroll>
          <h2 className="text-3xl font-bold mb-12 bg-gradient-to-r from-blue-500 to-cyan-400 text-center bg-clip-text text-transparent">
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* BitTree */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:shadow-lg transition-all bg-white/5">
              <img
                src="/src/assets/bittree.png"
                alt="BitTree"
                className="rounded-lg mb-4 w-full h-48 object-cover"
              />

              <h3 className="text-xl font-semibold text-white mb-2">
                BitTree - Link Management Platform
              </h3>

              <p className="text-gray-300 mb-4">
                Developed a modern link-sharing platform that allows users to
                create, manage, and share multiple links through a single
                profile-based page with a clean user interface.
              </p>

              <div className="text-sm text-blue-400 font-medium mb-4">
                Skills: Next.js, React.js, Tailwind CSS, Node.js, MongoDB
              </div>

              <a
                href="https://bittree-five.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 px-4 py-2 border border-blue-400 text-blue-400 rounded hover:bg-blue-500 hover:text-white transition"
              >
                View Project
              </a>
            </div>


            {/* BitLinks */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:shadow-lg transition-all bg-white/5">
              <img
                src="/src/assets/bitlinks.png"
                alt="BitLinks"
                className="rounded-lg mb-4 w-full h-48 object-cover"
              />

              <h3 className="text-xl font-semibold text-white mb-2">
                BitLinks - URL Shortener
              </h3>

              <p className="text-gray-300 mb-4">
                Built a URL shortening application that converts long URLs into
                short shareable links with efficient database management and
                responsive frontend design.
              </p>

              <div className="text-sm text-blue-400 font-medium mb-4">
                Skills: Next.js, React.js, Tailwind CSS, Node.js, MongoDB
              </div>

              <a
                href="https://bitlinks-one-dusky.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 px-4 py-2 border border-blue-400 text-blue-400 rounded hover:bg-blue-500 hover:text-white transition"
              >
                View Project
              </a>
            </div>


            {/* PassOP */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:shadow-lg transition-all bg-white/5">
              <img
                src="/src/assets/PaasOP.png"
                alt="PassOP"
                className="rounded-lg mb-4 w-full h-48 object-cover"
              />

              <h3 className="text-xl 
              font-semibold text-white mb-2">
                PassOP - Password Manager
              </h3>

              <p className="text-gray-300 mb-4">
                Created a secure password management application that allows
                users to store, update, and manage credentials with an intuitive
                interface and efficient state handling.
              </p>

              <div className="text-sm text-blue-400 font-medium mb-4">
                Skills: React.js, JavaScript, Tailwind CSS, Node.js, MongoDB
              </div>

              <a
                href="https://github.com/Khushi-1-7/PaasOP--your-Password-Manager"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 px-4 py-2 border border-blue-400 text-blue-400 rounded hover:bg-blue-500 hover:text-white transition"
              >
                View Project
              </a>
            </div>


            {/* iTask */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:shadow-lg transition-all bg-white/5">
              <img
                src="/src/assets/iTask.png"
                alt="iTask"
                className="rounded-lg mb-4 w-full h-48 object-cover"
              />

              <h3 className="text-xl font-semibold text-white mb-2">
                iTask - Task Management Application
              </h3>

              <p className="text-gray-300 mb-4">
                Developed a productivity application for managing daily tasks
                with features like adding, updating, deleting, and tracking task
                completion status.
              </p>

              <div className="text-sm text-blue-400 font-medium mb-4">
                Skills: React.js, JavaScript, Tailwind CSS, React Hooks
              </div>

              <a
                href="https://github.com/Khushi-1-7/To-do-list-"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 px-4 py-2 border border-blue-400 text-blue-400 rounded hover:bg-blue-500 hover:text-white transition"
              >
                View Project
              </a>
            </div>

          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
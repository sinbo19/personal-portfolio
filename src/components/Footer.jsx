 
function Footer() {
  return (
    <footer className="bg-slate-950 text-white px-6 py-10 font-main">
      <div className="max-w-6xl mx-auto">

        <div className="text-center">
          <h2 className="text-2xl font-bold mb-3">
            Meseret Wolela
          </h2>

          <p className="text-slate-400 mb-6">
            Software Engineering Student & Aspiring Web Developer
          </p>

          <div className="flex justify-center gap-6 mb-8">
            <a
              href="https://github.com/sinbo19"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-white transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/meseret-wolela-0628b3388/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-white transition"
            >
              LinkedIn
            </a>
          </div>

          <a
            href="#home"
            className="text-slate-300 hover:text-blue-400 transition"
          >
            Back to Top ↑
          </a>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Meseret Wolela. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer

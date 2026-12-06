

function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-sm"
      aria-label="Main navigation"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">

        <a
          href="#home"
          className="text-2xl font-bold text-brand hover:text-brand-dark transition"
        >
          Meseret<span className="text-slate-900">.</span>
        </a>

        <div className="flex flex-wrap justify-center items-center gap-5 md:gap-8">

          <a
            href="#home"
            className="text-slate-700 font-medium hover:text-brand transition"
          >
            Home
          </a>

          <a
            href="#about"
            className="text-slate-700 font-medium hover:text-brand transition"
          >
            About
          </a>

          <a
            href="#projects"
            className="text-slate-700 font-medium hover:text-brand transition"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="bg-brand text-white px-5 py-2 rounded-lg font-semibold hover:bg-brand-dark transition"
          >
            Contact Me
          </a>

        </div>
      </div>
    </nav>
  )
}

export default Navbar

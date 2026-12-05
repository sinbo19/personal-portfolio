
function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm" aria-label="Main navigation">
      <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">

        <a
          href="#home"
          className="text-2xl font-bold text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          Meseret.
        </a>

        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
          <a href="#home" className="text-slate-700 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
            Home
          </a>

          <a href="#about" className="text-slate-700 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
            About
          </a>

          <a href="#projects" className="text-slate-700 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
            Projects
          </a>

          <a href="#contact" className="text-slate-700 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
            Contact
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar


function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] flex items-center justify-center bg-slate-50 px-6 py-20 font-main"
    >
      <div className="max-w-4xl mx-auto text-center">

        <p className="text-brand font-semibold text-lg mb-4">
          Hello, welcome to my portfolio!
        </p>

        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
          I'm <span className="text-brand">Meseret Wolela</span>
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold text-slate-700 mb-6">
          Software Engineering Student & Aspiring Web Developer
        </h2>

        <p className="text-slate-600 text-lg leading-8 max-w-2xl mx-auto mb-10">
          I am a Software Engineering student at Adama Science and Technology
          University. I enjoy learning new technologies, building web
          applications, and solving programming problems.
        </p>

        <div className="flex flex-wrap justify-center gap-4">

          <a
            href="#projects"
            className="bg-brand text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-dark transition"
          >
            View My Projects
          </a>

          <a
            href="#contact"
            className="border border-brand text-brand px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Contact Me
          </a>

        </div>
      </div>
    </section>
  )
}

export default Hero

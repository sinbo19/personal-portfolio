
function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] flex items-center bg-slate-50 px-6 py-20 font-main"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left side: Introduction */}
        <div className="text-center md:text-left">

          <p className="text-brand font-semibold text-lg mb-4">
            Hello, welcome to my portfolio!
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            I'm <span className="text-brand">Meseret Wolela</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-slate-700 mb-6">
            Aspiring Software Engineer & Web Developer
          </h2>

          <p className="text-slate-600 text-lg leading-8 mb-10">
            I am a Software Engineering student at Adama Science and
            Technology University with a passion for web development
            and problem-solving. I enjoy building projects, exploring
            new technologies, and continuously improving my programming
            skills. My goal is to become a skilled software engineer
            and create solutions that make a difference.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4">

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

        {/* Right side: Decorative design */}
        <div className="flex justify-center items-center">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-blue-100 flex items-center justify-center">
            <div className="w-48 h-48 md:w-60 md:h-60 rounded-full bg-brand flex items-center justify-center shadow-xl">
              <span className="text-white text-7xl md:text-8xl font-bold">
                MW
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero

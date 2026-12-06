
function About() {
  return (
    <section id="about" className="bg-white px-6 py-20 font-main">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-brand font-semibold mb-3">
            Get to know me
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-5">
              My Journey in Technology
            </h3>

            <p className="text-slate-600 text-lg leading-8 mb-5">
              I am a Software Engineering student at Adama Science and
              Technology University. I am passionate about technology,
              software development, and solving problems.
            </p>

            <p className="text-slate-600 text-lg leading-8">
              I enjoy learning programming languages, exploring new
              technologies, and building practical projects. I am
              continuously improving my skills and working toward
              becoming a skilled software engineer.
            </p>
          </div>

          <div className="bg-blue-50 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-slate-800 mb-6">
              My Interests
            </h3>

            <ul className="space-y-4 text-slate-700">
              <li>• Web Development</li>
              <li>• Software Engineering</li>
              <li>• Problem Solving</li>
              <li>• Learning New Technologies</li>
              <li>• Building Projects</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About

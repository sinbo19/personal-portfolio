
import { Link } from 'react-router-dom'
import projects from '../data/projects'

function Projects() {
  return (
    <section id="projects" className="bg-slate-50 px-6 py-20 font-main">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-brand font-semibold mb-3">
            My Work
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>

          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Here are some projects I have built while learning and
            improving my software development skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="group flex flex-col bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-blue-300 transition duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-brand flex items-center justify-center font-bold text-lg mb-6">
                0{index + 1}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand transition">
                {project.title}
              </h3>

              <p className="text-slate-600 leading-7 mb-6 flex-grow">
                {project.description}
              </p>

              <div className="border-t border-slate-100 pt-5">
                <p className="text-slate-500 text-sm mb-3">
                  Technologies
                </p>

                <p className="text-brand font-semibold text-sm">
                  {project.technologies}
                </p>

                <p className="text-brand font-semibold text-sm mt-5">
                  View Project Details →
                </p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects

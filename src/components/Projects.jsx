import { Link } from 'react-router-dom'

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'ShopEase',
      description: 'An online marketplace built with React and Tailwind CSS.',
      technologies: 'React, Tailwind CSS',
    },
    {
      id: 2,
      title: 'User Directory',
      description: 'A website that displays user information using React components.',
      technologies: 'React, JavaScript',
    },
    {
      id: 3,
      title: 'Personal Portfolio',
      description: 'A personal website to present my skills, projects, and contact information.',
      technologies: 'React, Tailwind CSS',
    },
  ]

  return (
    <section id="projects" className="bg-slate-50 px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
          My Projects
        </h2>

        <p className="text-slate-600 text-center mb-12">
          Here are some projects I have worked on.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="block bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-lg hover:border-blue-400 transition"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {project.title}
              </h3>

              <p className="text-slate-600 mb-4">
                {project.description}
              </p>

              <p className="text-blue-600 font-semibold text-sm">
                {project.technologies}
              </p>

              <p className="text-blue-600 font-semibold mt-5">
                View Details →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
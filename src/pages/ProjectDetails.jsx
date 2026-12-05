import { useParams, Link } from 'react-router-dom'

function ProjectDetails() {
  const { projectId } = useParams()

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
      description: 'A personal website to present my skills and projects.',
      technologies: 'React, Tailwind CSS',
    },
  ]

  const project = projects.find(
    (item) => item.id === Number(projectId)
  )

  if (!project) {
    return <h1 className="text-center text-3xl mt-20">Project Not Found</h1>
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="text-blue-600 font-semibold">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-slate-900 mt-8 mb-6">
          {project.title}
        </h1>

        <p className="text-slate-600 text-lg mb-6">
          {project.description}
        </p>

        <p className="text-blue-600 font-semibold">
          Technologies: {project.technologies}
        </p>
      </div>
    </div>
  )
}

export default ProjectDetails
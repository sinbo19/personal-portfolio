
import { useParams, Link } from 'react-router-dom'
import projects from '../data/projects'

function ProjectDetails() {
  const { projectId } = useParams()

  const project = projects.find(
    (item) => item.id === Number(projectId)
  )

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">
          Project Not Found
        </h1>

        <Link to="/" className="text-brand font-semibold">
          ← Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-20">
      <div className="max-w-4xl mx-auto">

        <Link to="/" className="text-brand hover:text-brand-dark font-semibold">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-slate-900 mt-8 mb-6">
          {project.title}
        </h1>

        <p className="text-slate-600 text-lg mb-6">
          {project.description}
        </p>

        <p className="text-brand font-semibold">
          Technologies: {project.technologies}
        </p>

      </div>
    </div>
  )
}

export default ProjectDetails


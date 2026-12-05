import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ProjectDetails from './pages/ProjectDetails'

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-slate-900 mb-4">
        404 - Page Not Found
      </h1>

      <p className="text-slate-600">
        Sorry, the page you are looking for does not exist.
      </p>

      <a href="/" className="text-blue-600 mt-6">
        Back to Home
      </a>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects/:projectId" element={<ProjectDetails />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
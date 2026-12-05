function Footer() {
  return (
    <footer className="bg-slate-900 text-white px-6 py-8">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-lg font-semibold mb-2">
          Meseret Wolela
        </p>

        <p className="text-slate-400 text-sm mb-4">
          Software Engineering Student & Aspiring Web Developer
        </p>

        <a
          href="https://github.com/sinbo19"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300"
        >
          Visit My GitHub
        </a>

        <p className="text-slate-500 text-sm mt-6">
          © {new Date().getFullYear()} Meseret Wolela. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer 
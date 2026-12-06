
import { useState } from 'react'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle')

  function handleSubmit(event) {
    event.preventDefault()

    setStatus('submitting')

    setTimeout(() => {
      if (email.includes('error')) {
        setStatus('error')
      } else {
        setStatus('success')
        setName('')
        setEmail('')
        setMessage('')
      }
    }, 1500)
  }

  return (
    <section id="contact" className="bg-white px-6 py-20 font-main">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-brand font-semibold mb-3">
            Get in touch
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Contact Me
          </h2>

          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Have a question, an opportunity, or an idea?
            I would love to hear from you.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-slate-50 p-6 md:p-10 rounded-2xl border border-slate-200 shadow-sm">

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label htmlFor="name" className="block mb-2 font-semibold text-slate-800">
                Your Name
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-blue-100 transition"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 font-semibold text-slate-800">
                Your Email
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-blue-100 transition"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="message" className="block mb-2 font-semibold text-slate-800">
                Your Message
              </label>

              <textarea
                id="message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
                rows="5"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-blue-100 transition resize-y"
                placeholder="Write your message..."
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full bg-brand text-white py-3 rounded-lg font-semibold hover:bg-brand-dark disabled:opacity-50 transition"
            >
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p role="status" className="text-green-600 font-semibold text-center">
                Thank you! Your message was submitted successfully.
              </p>
            )}

            {status === 'error' && (
              <p role="alert" className="text-red-600 font-semibold text-center">
                Sorry, something went wrong. Please try again.
              </p>
            )}

          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact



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
    <section id="contact" className="bg-white px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
          Contact Me
        </h2>

        <p className="text-slate-600 text-center mb-10">
          Have a question or want to work together? Send me a message.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block mb-2 font-semibold">
              Your Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block mb-2 font-semibold">
              Your Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label htmlFor="message" className="block mb-2 font-semibold">
              Your Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
              rows="5"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
              placeholder="Write your message"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {status === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p role="status" className="text-green-600 font-semibold">
              Thank you! Your message was submitted successfully.
            </p>
          )}

          {status === 'error' && (
            <p role="alert" className="text-red-600 font-semibold">
              Sorry, something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact

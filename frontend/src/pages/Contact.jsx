
import { useState } from 'react'
import { Mail, MapPin, Send, Code2, BriefcaseBusiness } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: ''
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submissionStatus, setSubmissionStatus] = useState('idle')

  const handleChange = (event) => {
    setForm(currentForm => ({
      ...currentForm,
      [event.target.name]: event.target.value
    }))
    if (submissionStatus !== 'sending') {
      setSubmissionStatus('idle')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT
    if (!endpoint) {
      setSubmissionStatus('unconfigured')
      return
    }

    setSubmissionStatus('sending')

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      })

      if (!response.ok) {
        console.error(`Formspree rejected the message (HTTP ${response.status}).`)
        setSubmissionStatus('error')
        return
      }

      setForm(initialForm)
      setSubmissionStatus('success')
    } catch (error) {
      console.error('Could not send the contact form message:', error)
      setSubmissionStatus('error')
    }
  }

  return (
    <section className="section-container inner-page">
      <p className="eyebrow">GET IN TOUCH</p>

      <h1 className="page-title">
        Let's connect<span className="accent-dot">.</span>
      </h1>

      <p className="page-description">
        Interested in working together, discussing opportunities,
        or simply connecting? Feel free to reach out.
      </p>

      <div className="contact-grid">
        <div className="contact-info">
          <h2>I'd love to hear from you.</h2>

          <p>
            Whether it's an internship opportunity, collaboration,
            or a conversation about design and technology,
            my inbox is open.
          </p>

          <div className="contact-detail">
            <Mail />
            <div>
              <span>EMAIL</span>
              <strong>{personalInfo.email || 'Add your email address'}</strong>
            </div>
          </div>

          <div className="contact-detail">
            <MapPin />
            <div>
              <span>LOCATION</span>
              <strong>{personalInfo.location}</strong>
            </div>
          </div>

          <div className="contact-socials">
            <a href={personalInfo.github} target="_blank" rel="noreferrer">
              <Code2 />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              <BriefcaseBusiness />
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="What is this about?"
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message..."
            rows="5"
            required
          />

          <button
            className="button button-primary"
            type="submit"
            disabled={submissionStatus === 'sending'}
          >
            {submissionStatus === 'sending' ? 'Sending...' : 'Send message'}
            <Send size={16} />
          </button>

          {submissionStatus !== 'idle' && (
            <p
              className="form-note"
              role={submissionStatus === 'error' ? 'alert' : 'status'}
              aria-live="polite"
            >
              {submissionStatus === 'sending' && 'Sending your message...'}
              {submissionStatus === 'success' && 'Thanks! Your message has been sent.'}
              {submissionStatus === 'unconfigured' && (
                <>
                  The contact form is not configured yet. Please email{' '}
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>.
                </>
              )}
              {submissionStatus === 'error' && (
                <>
                  Your message could not be sent. Please try again or email{' '}
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>.
                </>
              )}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

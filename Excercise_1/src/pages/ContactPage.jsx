import { useState } from 'react'

const initialContactForm = {
  name: '',
  email: '',
  message: '',
}

function ContactPage() {
  const [form, setForm] = useState(initialContactForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setForm(initialContactForm)
  }

  return (
    <div className="page-stack">
      <section className="content-grid">
        <article className="panel-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Reach the front desk</p>
              <h2>Contact Page</h2>
            </div>
          </div>
          <div className="service-grid">
            <div className="info-card">
              <span className="card-index">01</span>
              <p>Emergency line: +91 44 4000 1200</p>
            </div>
            <div className="info-card">
              <span className="card-index">02</span>
              <p>Email: support@careaxishospital.com</p>
            </div>
            <div className="info-card">
              <span className="card-index">03</span>
              <p>Address: 12 Wellness Avenue, Chennai</p>
            </div>
            <div className="info-card">
              <span className="card-index">04</span>
              <p>Outpatient desk: Mon-Sat, 8:00 AM to 8:00 PM</p>
            </div>
          </div>
        </article>

        <article className="panel-card page-form compact-form">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Support request</p>
              <h3>Send a message</h3>
            </div>
          </div>

          <form className="form-grid single-column" onSubmit={handleSubmit}>
            <label className="input-group">
              <span>Name</span>
              <input
                name="name"
                onChange={handleChange}
                placeholder="Your name"
                required
                type="text"
                value={form.name}
              />
            </label>

            <label className="input-group">
              <span>Email</span>
              <input
                name="email"
                onChange={handleChange}
                placeholder="you@example.com"
                required
                type="email"
                value={form.email}
              />
            </label>

            <label className="input-group">
              <span>Message</span>
              <textarea
                name="message"
                onChange={handleChange}
                placeholder="How can we help?"
                required
                rows="5"
                value={form.message}
              />
            </label>

            <div className="form-actions">
              <button className="button" type="submit">
                Send Message
              </button>
              {submitted ? (
                <p className="feedback success">
                  Message sent. Our care desk will respond soon.
                </p>
              ) : null}
            </div>
          </form>
        </article>
      </section>
    </div>
  )
}

export default ContactPage

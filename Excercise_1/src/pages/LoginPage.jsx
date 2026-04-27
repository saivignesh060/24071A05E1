import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function LoginPage({ onLogin, redirectPath, role }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [feedback, setFeedback] = useState(null)
  const navigate = useNavigate()

  const isManagement = role === 'management'

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = onLogin(form, role)
    setFeedback(result)

    if (result.success) {
      window.setTimeout(() => navigate(redirectPath), 700)
    }
  }

  return (
    <section className="panel-card page-form auth-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{isManagement ? 'Management Access' : 'Patient Access'}</p>
          <h2>{isManagement ? 'Hospital Management Login' : 'Patient Login'}</h2>
        </div>
      </div>

      <form className="form-grid single-column" onSubmit={handleSubmit}>
        <label className="input-group">
          <span>Email</span>
          <input
            name="email"
            onChange={handleChange}
            placeholder={isManagement ? 'Enter management email' : 'patient@example.com'}
            required
            type="email"
            value={form.email}
          />
        </label>

        <label className="input-group">
          <span>Password</span>
          <input
            name="password"
            onChange={handleChange}
            placeholder="Enter password"
            required
            type="password"
            value={form.password}
          />
        </label>

        <div className="form-actions">
          <button className="button" type="submit">
            Login
          </button>
          <Link
            className="text-link"
            to={isManagement ? '/patient/login' : '/patient/register'}
          >
            {isManagement ? 'Patient Login' : 'Create Account'}
          </Link>
        </div>

        {feedback ? (
          <p className={feedback.success ? 'feedback success' : 'feedback error'}>
            {feedback.message}
          </p>
        ) : null}
      </form>
    </section>
  )
}

export default LoginPage

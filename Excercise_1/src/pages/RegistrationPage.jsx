import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const initialForm = {
  fullName: '',
  email: '',
  password: '',
  phone: '',
  age: '',
  gender: 'Female',
  reason: 'General consultation',
  preferredDoctor: 'No preference',
}

function RegistrationPage({ doctors, loginPath, onRegister }) {
  const [form, setForm] = useState(initialForm)
  const [feedback, setFeedback] = useState(null)
  const navigate = useNavigate()

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (form.password.trim().length < 6) {
      setFeedback({
        success: false,
        message: 'Password must be at least 6 characters.',
      })
      return
    }

    const result = onRegister(form)
    setFeedback(result)

    if (result.success) {
      setForm(initialForm)
      window.setTimeout(() => navigate(loginPath), 900)
    }
  }

  return (
    <section className="panel-card page-form">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Patient Account</p>
          <h2>Registration</h2>
        </div>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label className="input-group">
          <span>Full Name</span>
          <input
            name="fullName"
            onChange={handleChange}
            placeholder="Enter full name"
            required
            type="text"
            value={form.fullName}
          />
        </label>

        <label className="input-group">
          <span>Email</span>
          <input
            name="email"
            onChange={handleChange}
            placeholder="patient@example.com"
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
            placeholder="Minimum 6 characters"
            required
            type="password"
            value={form.password}
          />
        </label>

        <label className="input-group">
          <span>Phone</span>
          <input
            name="phone"
            onChange={handleChange}
            placeholder="+91 98765 43210"
            required
            type="tel"
            value={form.phone}
          />
        </label>

        <label className="input-group">
          <span>Age</span>
          <input
            min="0"
            name="age"
            onChange={handleChange}
            placeholder="Age"
            required
            type="number"
            value={form.age}
          />
        </label>

        <label className="input-group">
          <span>Gender</span>
          <select name="gender" onChange={handleChange} value={form.gender}>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
          </select>
        </label>

        <label className="input-group">
          <span>Reason for Visit</span>
          <input
            name="reason"
            onChange={handleChange}
            placeholder="General consultation"
            required
            type="text"
            value={form.reason}
          />
        </label>

        <label className="input-group">
          <span>Preferred Doctor</span>
          <select
            name="preferredDoctor"
            onChange={handleChange}
            value={form.preferredDoctor}
          >
            <option>No preference</option>
            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.name}>
                {doctor.name} - {doctor.specialty}
              </option>
            ))}
          </select>
        </label>

        <div className="form-actions">
          <button className="button" type="submit">
            Create Account
          </button>
          {feedback ? (
            <p className={feedback.success ? 'feedback success' : 'feedback error'}>
              {feedback.message}
            </p>
          ) : null}
        </div>
      </form>
    </section>
  )
}

export default RegistrationPage

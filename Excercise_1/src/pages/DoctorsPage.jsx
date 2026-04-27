import { useState } from 'react'

const createDoctorForm = (departments) => ({
  name: '',
  specialty: departments?.[0] ?? 'General Medicine',
  experience: '',
  availability: '',
  room: '',
  contact: '',
})

function DoctorsPage({ departments = [], doctors, mode, onAddDoctor }) {
  const isManagement = mode === 'management'
  const [form, setForm] = useState(() => createDoctorForm(departments))
  const [feedback, setFeedback] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!onAddDoctor) {
      return
    }

    const result = onAddDoctor(form)
    setFeedback(result)

    if (result.success) {
      setForm(createDoctorForm(departments))
    }
  }

  return (
    <div className="page-stack">
      {isManagement ? (
        <section className="content-grid">
          <article className="panel-card">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Doctor administration</p>
                <h2>Manage Doctor List</h2>
              </div>
            </div>
            <div className="stats-grid tight">
              <article className="stat-card">
                <p>Doctors listed</p>
                <strong>{doctors.length}</strong>
              </article>
              <article className="stat-card">
                <p>Departments covered</p>
                <strong>{new Set(doctors.map((doctor) => doctor.specialty)).size}</strong>
              </article>
            </div>
          </article>

          <article className="panel-card page-form">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Add specialist</p>
                <h3>New doctor entry</h3>
              </div>
            </div>

            <form className="form-grid" onSubmit={handleSubmit}>
              <label className="input-group">
                <span>Doctor Name</span>
                <input
                  name="name"
                  onChange={handleChange}
                  placeholder="Dr. Name"
                  required
                  type="text"
                  value={form.name}
                />
              </label>

              <label className="input-group">
                <span>Specialty</span>
                <select
                  name="specialty"
                  onChange={handleChange}
                  value={form.specialty}
                >
                  {departments.map((department) => (
                    <option key={department} value={department}>
                      {department}
                    </option>
                  ))}
                </select>
              </label>

              <label className="input-group">
                <span>Experience</span>
                <input
                  name="experience"
                  onChange={handleChange}
                  placeholder="8 years"
                  required
                  type="text"
                  value={form.experience}
                />
              </label>

              <label className="input-group">
                <span>Availability</span>
                <input
                  name="availability"
                  onChange={handleChange}
                  placeholder="Mon-Fri | 9:00 AM - 2:00 PM"
                  required
                  type="text"
                  value={form.availability}
                />
              </label>

              <label className="input-group">
                <span>Room</span>
                <input
                  name="room"
                  onChange={handleChange}
                  placeholder="B-210"
                  required
                  type="text"
                  value={form.room}
                />
              </label>

              <label className="input-group">
                <span>Contact</span>
                <input
                  name="contact"
                  onChange={handleChange}
                  placeholder="+91 44 4100 250"
                  required
                  type="text"
                  value={form.contact}
                />
              </label>

              <div className="form-actions">
                <button className="button" type="submit">
                  Add Doctor
                </button>
                {feedback ? (
                  <p className={feedback.success ? 'feedback success' : 'feedback error'}>
                    {feedback.message}
                  </p>
                ) : null}
              </div>
            </form>
          </article>
        </section>
      ) : (
        <section className="panel-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Clinical directory</p>
              <h2>Doctor List</h2>
            </div>
            <p className="section-note">
              Browse specialists, rooms, contact numbers, and appointment windows.
            </p>
          </div>
        </section>
      )}

      <section className="panel-card">
        {!isManagement ? (
          <div className="section-heading">
            <div>
              <p className="eyebrow">Browse specialists</p>
              <h3>Available doctors</h3>
            </div>
          </div>
        ) : null}
        <div className="doctor-grid">
          {doctors.map((doctor) => (
            <article className="doctor-card" key={doctor.id}>
              <span className="doctor-badge">{doctor.specialty}</span>
              <h3>{doctor.name}</h3>
              <p>{doctor.experience} experience</p>
              <p>{doctor.availability}</p>
              <p>Room {doctor.room}</p>
              <p>{doctor.contact}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default DoctorsPage

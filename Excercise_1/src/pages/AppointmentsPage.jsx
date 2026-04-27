import { useState } from 'react'

const getTodayDate = () => new Date().toISOString().split('T')[0]

const createInitialForm = (activeUser) => ({
  patientName: activeUser?.fullName ?? '',
  patientEmail: activeUser?.email ?? '',
  doctorName: '',
  department: '',
  date: '',
  time: '',
  note: '',
})

function AppointmentsPage({ activeUser, appointments, doctors, onBookAppointment }) {
  const [form, setForm] = useState(() => createInitialForm(activeUser))
  const [feedback, setFeedback] = useState(null)

  const sortedAppointments = [...appointments].sort((left, right) =>
    `${left.date}T${left.time}`.localeCompare(`${right.date}T${right.time}`),
  )

  const handleChange = (event) => {
    const { name, value } = event.target

    if (name === 'doctorName') {
      const selectedDoctor = doctors.find((doctor) => doctor.name === value)
      setForm((current) => ({
        ...current,
        doctorName: value,
        department: selectedDoctor?.specialty ?? '',
      }))
      return
    }

    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = onBookAppointment(form)
    setFeedback(result)

    if (result.success) {
      setForm(createInitialForm(activeUser))
    }
  }

  return (
    <div className="page-stack">
      <section className="panel-card page-form">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Patient booking</p>
            <h2>Appointment Booking</h2>
          </div>
          <p className="section-note">
            Bookings from this page are linked only to the current patient account.
          </p>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="input-group">
            <span>Patient Name</span>
            <input name="patientName" readOnly type="text" value={form.patientName} />
          </label>

          <label className="input-group">
            <span>Email</span>
            <input name="patientEmail" readOnly type="email" value={form.patientEmail} />
          </label>

          <label className="input-group">
            <span>Doctor</span>
            <select
              name="doctorName"
              onChange={handleChange}
              required
              value={form.doctorName}
            >
              <option value="">Select doctor</option>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.name}>
                  {doctor.name} - {doctor.specialty}
                </option>
              ))}
            </select>
          </label>

          <label className="input-group">
            <span>Department</span>
            <input
              name="department"
              onChange={handleChange}
              placeholder="Department"
              readOnly
              required
              type="text"
              value={form.department}
            />
          </label>

          <label className="input-group">
            <span>Date</span>
            <input
              min={getTodayDate()}
              name="date"
              onChange={handleChange}
              required
              type="date"
              value={form.date}
            />
          </label>

          <label className="input-group">
            <span>Time</span>
            <input
              name="time"
              onChange={handleChange}
              required
              type="time"
              value={form.time}
            />
          </label>

          <label className="input-group full-width">
            <span>Notes</span>
            <textarea
              name="note"
              onChange={handleChange}
              placeholder="Describe symptoms or visit details"
              rows="4"
              value={form.note}
            />
          </label>

          <div className="form-actions">
            <button className="button" type="submit">
              Confirm Booking
            </button>
            {feedback ? (
              <p className={feedback.success ? 'feedback success' : 'feedback error'}>
                {feedback.message}
              </p>
            ) : null}
          </div>
        </form>
      </section>

      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">My confirmations</p>
            <h3>Scheduled appointments</h3>
          </div>
        </div>
        <div className="schedule-list">
          {sortedAppointments.length ? (
            sortedAppointments.map((appointment) => (
              <div className="schedule-item" key={appointment.id}>
                <div>
                  <strong>{appointment.doctorName}</strong>
                  <p>
                    {appointment.department} | {appointment.note || 'Consultation'}
                  </p>
                </div>
                <span className="status-pill">
                  {appointment.date} at {appointment.time}
                </span>
              </div>
            ))
          ) : (
            <div className="info-card">
              <p>No appointments booked under your patient profile yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default AppointmentsPage

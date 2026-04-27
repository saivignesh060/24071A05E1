import { Link } from 'react-router-dom'

function PatientDashboardPage({ activeUser, appointments, doctors }) {
  const sortedAppointments = [...appointments].sort((left, right) =>
    `${left.date}T${left.time}`.localeCompare(`${right.date}T${right.time}`),
  )
  const nextAppointment = sortedAppointments[0]

  return (
    <div className="page-stack">
      <section className="hero-panel dashboard-hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Patient dashboard</p>
          <h2>Welcome back, {activeUser.fullName}.</h2>
          <p className="hero-text">
            Manage your personal details, review upcoming visits, and book new
            appointments from your patient portal.
          </p>
          <div className="action-row">
            <Link className="button" to="/patient/appointments">
              Book Appointment
            </Link>
            <Link className="button secondary" to="/patient/details">
              View My Details
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <p className="card-tag">Your next step</p>
          <div className="mini-metric">
            <span>{appointments.length}</span>
            <p>Appointments linked to your account</p>
          </div>
          <div className="mini-metric">
            <span>{doctors.length}</span>
            <p>Doctors available to book</p>
          </div>
          <div className="mini-metric">
            <span>{nextAppointment ? nextAppointment.date : 'None'}</span>
            <p>{nextAppointment ? nextAppointment.doctorName : 'No visit scheduled yet'}</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PatientDashboardPage

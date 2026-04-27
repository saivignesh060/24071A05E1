function PatientDetailsPage({ activeUser, appointments, patientRecord }) {
  const sortedAppointments = [...appointments].sort((left, right) =>
    `${left.date}T${left.time}`.localeCompare(`${right.date}T${right.time}`),
  )

  return (
    <div className="page-stack">
      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">My profile</p>
            <h2>Patient Details</h2>
          </div>
          <p className="section-note">Account summary and appointment history.</p>
        </div>

        <div className="stats-grid tight">
          <article className="stat-card">
            <p>Appointments</p>
            <strong>{appointments.length}</strong>
          </article>
          <article className="stat-card">
            <p>Preferred Doctor</p>
            <strong>{patientRecord?.doctor ?? activeUser.preferredDoctor}</strong>
          </article>
          <article className="stat-card">
            <p>Last Visit</p>
            <strong>{patientRecord?.lastVisit ?? 'Pending'}</strong>
          </article>
          <article className="stat-card">
            <p>Status</p>
            <strong>{patientRecord?.status ?? 'Active'}</strong>
          </article>
        </div>
      </section>

      <section className="content-grid">
        <article className="panel-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Personal summary</p>
              <h3>{activeUser.fullName}</h3>
            </div>
          </div>
          <div className="detail-grid">
            <div className="info-card">
              <span className="card-index">01</span>
              <p>Email: {activeUser.email}</p>
            </div>
            <div className="info-card">
              <span className="card-index">02</span>
              <p>Phone: {activeUser.phone}</p>
            </div>
            <div className="info-card">
              <span className="card-index">03</span>
              <p>Age: {activeUser.age}</p>
            </div>
            <div className="info-card">
              <span className="card-index">04</span>
              <p>Gender: {activeUser.gender}</p>
            </div>
            <div className="info-card">
              <span className="card-index">05</span>
              <p>Reason: {activeUser.reason}</p>
            </div>
            <div className="info-card">
              <span className="card-index">06</span>
              <p>
                Preferred doctor: {activeUser.preferredDoctor ?? 'No preference'}
              </p>
            </div>
          </div>
        </article>

        <article className="panel-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Appointment history</p>
              <h3>My bookings</h3>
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
                <p>No appointments booked under this account yet.</p>
              </div>
            )}
          </div>
        </article>
      </section>
    </div>
  )
}

export default PatientDetailsPage

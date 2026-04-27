function ManagementDashboardPage({ appointments, doctors, patients, patientUsers }) {
  const sortedAppointments = [...appointments]
    .sort((left, right) =>
      `${left.date}T${left.time}`.localeCompare(`${right.date}T${right.time}`),
    )
    .slice(0, 4)

  const recentRegistrations = [...patientUsers]
    .sort((left, right) =>
      (right.createdAt ?? '').localeCompare(left.createdAt ?? ''),
    )
    .slice(0, 4)

  return (
    <div className="page-stack">
      <section className="stats-grid">
        <article className="stat-card">
          <p>Patient Registrations</p>
          <strong>{patientUsers.length}</strong>
        </article>
        <article className="stat-card">
          <p>Doctor Directory</p>
          <strong>{doctors.length}</strong>
        </article>
        <article className="stat-card">
          <p>Appointments</p>
          <strong>{appointments.length}</strong>
        </article>
        <article className="stat-card">
          <p>Records Requiring Attention</p>
          <strong>{patients.filter((patient) => patient.status !== 'Stable').length}</strong>
        </article>
      </section>

      <section className="content-grid">
        <article className="panel-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Appointment flow</p>
              <h3>Upcoming bookings</h3>
            </div>
          </div>
          <div className="schedule-list">
            {sortedAppointments.map((appointment) => (
              <div className="schedule-item" key={appointment.id}>
                <div>
                  <strong>{appointment.patientName}</strong>
                  <p>
                    {appointment.doctorName} | {appointment.department}
                  </p>
                </div>
                <span className="status-pill">
                  {appointment.date} at {appointment.time}
                </span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Portal activity</p>
              <h3>Latest patient registrations</h3>
            </div>
          </div>
          <div className="schedule-list">
            {recentRegistrations.length ? (
              recentRegistrations.map((patient) => (
                <div className="schedule-item" key={patient.id}>
                  <div>
                    <strong>{patient.fullName}</strong>
                    <p>{patient.reason}</p>
                  </div>
                  <span className="status-pill">{patient.email}</span>
                </div>
              ))
            ) : (
              <div className="info-card">
                <p>No registrations yet.</p>
              </div>
            )}
          </div>
        </article>
      </section>
    </div>
  )
}

export default ManagementDashboardPage

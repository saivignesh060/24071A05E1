function ManagementAppointmentsPage({ appointments }) {
  const sortedAppointments = [...appointments].sort((left, right) =>
    `${left.date}T${left.time}`.localeCompare(`${right.date}T${right.time}`),
  )

  return (
    <div className="page-stack">
      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Operational schedule</p>
            <h2>Appointment Overview</h2>
          </div>
          <p className="section-note">
            Hospital management can review every booked appointment across the
            system from here.
          </p>
        </div>

        <div className="stats-grid tight">
          <article className="stat-card">
            <p>Total appointments</p>
            <strong>{appointments.length}</strong>
          </article>
          <article className="stat-card">
            <p>Confirmed status</p>
            <strong>
              {appointments.filter((appointment) => appointment.status === 'Confirmed').length}
            </strong>
          </article>
          <article className="stat-card">
            <p>Departments covered</p>
            <strong>
              {new Set(appointments.map((appointment) => appointment.department)).size}
            </strong>
          </article>
        </div>
      </section>

      <section className="panel-card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Appointment ID</th>
                <th>Patient</th>
                <th>Email</th>
                <th>Doctor</th>
                <th>Department</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {sortedAppointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td>{appointment.id}</td>
                  <td>{appointment.patientName}</td>
                  <td>{appointment.patientEmail}</td>
                  <td>{appointment.doctorName}</td>
                  <td>{appointment.department}</td>
                  <td>{appointment.date}</td>
                  <td>{appointment.time}</td>
                  <td>
                    <span className="status-pill">{appointment.status}</span>
                  </td>
                  <td>{appointment.note || '--'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default ManagementAppointmentsPage

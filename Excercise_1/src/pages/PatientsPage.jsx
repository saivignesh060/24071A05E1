function PatientsPage({ appointments, patients, patientUsers }) {
  return (
    <div className="page-stack">
      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Management records</p>
            <h2>Patient Details</h2>
          </div>
          <p className="section-note">
            Hospital management can review all patient profiles and operational
            status from this page.
          </p>
        </div>

        <div className="stats-grid tight">
          <article className="stat-card">
            <p>Total patient cards</p>
            <strong>{patients.length}</strong>
          </article>
          <article className="stat-card">
            <p>Portal registrations</p>
            <strong>{patientUsers.length}</strong>
          </article>
          <article className="stat-card">
            <p>Appointments tracked</p>
            <strong>{appointments.length}</strong>
          </article>
          <article className="stat-card">
            <p>Follow-up ready</p>
            <strong>
              {patients.filter((patient) => patient.status !== 'Stable').length}
            </strong>
          </article>
        </div>
      </section>

      <section className="panel-card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Condition</th>
                <th>Doctor</th>
                <th>Last Visit</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>
                  <td>{patient.name}</td>
                  <td>{patient.email ?? '--'}</td>
                  <td>{patient.phone ?? '--'}</td>
                  <td>{patient.age}</td>
                  <td>{patient.gender}</td>
                  <td>{patient.condition}</td>
                  <td>{patient.doctor}</td>
                  <td>{patient.lastVisit}</td>
                  <td>
                    <span className="status-pill">{patient.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default PatientsPage

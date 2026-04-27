import { NavLink, Outlet } from 'react-router-dom'

const publicNavItems = [
  { to: '/', label: 'Home' },
  { to: '/patient/register', label: 'Patient Register' },
  { to: '/patient/login', label: 'Patient Login' },
  { to: '/management/login', label: 'Management Login' },
  { to: '/contact', label: 'Contact' },
]

const patientNavItems = [
  { to: '/patient/dashboard', label: 'Dashboard' },
  { to: '/patient/details', label: 'My Details' },
  { to: '/patient/doctors', label: 'Doctors' },
  { to: '/patient/appointments', label: 'Appointments' },
  { to: '/contact', label: 'Contact' },
]

const managementNavItems = [
  { to: '/management/dashboard', label: 'Dashboard' },
  { to: '/management/patients', label: 'Patients' },
  { to: '/management/doctors', label: 'Doctors' },
  { to: '/management/appointments', label: 'Appointments' },
  { to: '/contact', label: 'Contact' },
]

function Layout({ activeUser, onLogout }) {
  const navItems =
    activeUser?.role === 'management'
      ? managementNavItems
      : activeUser?.role === 'patient'
        ? patientNavItems
        : publicNavItems

  const portalLabel =
    activeUser?.role === 'management'
      ? 'Management Console'
      : activeUser?.role === 'patient'
        ? 'Patient Portal'
        : 'Care Platform'

  return (
    <div className="app-shell">
      <header className="shell-header">
        <div className="brand-panel">
          <p className="eyebrow">{portalLabel}</p>
          <div className="brand-row">
            <div className="brand-mark">HM</div>
            <div>
              <h1>CareAxis Hospital</h1>
            </div>
          </div>
        </div>

        <div className="header-actions">
          <nav className="main-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                className={({ isActive }) =>
                  isActive ? 'nav-link nav-link-active' : 'nav-link'
                }
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {activeUser ? (
            <div className="account-panel">
              <div>
                <p className="account-name">{activeUser.fullName}</p>
                <span className="account-role">{activeUser.email}</span>
              </div>
              <button className="button secondary nav-logout" onClick={onLogout} type="button">
                Logout
              </button>
            </div>
          ) : null}
        </div>
      </header>

      <main className="page-shell">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div>
          <p className="footer-title">24/7 Support Desk</p>
          <p>Emergency line: +91 44 4000 1200</p>
        </div>
        <div>
          <p className="footer-title">CareAxis Hospital</p>
          <p>Nizampet, Hyderabad, India</p>
        </div>
        <div>
          <p className="footer-title">Outpatient Hours</p>
          <p>Mon-Sat, 8:00 AM to 8:00 PM</p>
        </div>
        <p className="footer-copy">Copyright &copy; 24071A05E1</p>
      </footer>
    </div>
  )
}

export default Layout

import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <section className="home-portal-grid">
      <article className="home-portal-card">
        <h2>Patient Login</h2>
        <Link className="button home-login-button" to="/patient/login">
          Login
        </Link>
      </article>

      <article className="home-portal-card home-portal-card-divider">
        <h2>Management Login</h2>
        <Link className="button home-login-button" to="/management/login">
          Login
        </Link>
      </article>
    </section>
  )
}

export default HomePage

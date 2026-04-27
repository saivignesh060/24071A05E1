import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="panel-card empty-state">
      <p className="eyebrow">Page not found</p>
      <h2>The requested route is not available.</h2>
      <p>Return to the hospital dashboard to continue browsing the demo.</p>
      <Link className="button" to="/">
        Back to Home
      </Link>
    </section>
  )
}

export default NotFoundPage

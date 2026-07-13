import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page Not Found | Aura Cafe House', 'The page you requested could not be found.')

  return (
    <main className="not-found">
      <div className="shell not-found-card">
        <span className="eyebrow">404</span>
        <h1>That page has wandered off with the last coffee order.</h1>
        <p>The route does not exist, but the rest of the cafe experience is ready for you.</p>
        <Link className="button button-solid" to="/">
          Back to Home
        </Link>
      </div>
    </main>
  )
}

import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <h1 className="text-4xl mb-4">Page not found</h1>
      <Link to="/" className="text-terracotta-dark underline">
        Go home
      </Link>
    </div>
  )
}

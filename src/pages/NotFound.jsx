import { Link } from 'react-router-dom'
import Container from '../components/Container'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center py-20">
      <Container>
        <div className="flex flex-col items-center text-center gap-6 max-w-md mx-auto">
          <span className="text-7xl" role="img" aria-label="Lost">
            🗺️
          </span>
          <h1 className="text-4xl font-semibold text-gray-900">404 — Not Found</h1>
          <p className="text-gray-600 leading-relaxed">
            Oops! The page you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/">
            <Button size="md">Back to Home</Button>
          </Link>
        </div>
      </Container>
    </main>
  )
}

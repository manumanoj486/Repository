import { Link, useLocation } from 'react-router-dom'
import Container from './Container'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const { pathname } = useLocation()

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
      <Container>
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-xl font-semibold text-indigo-600 tracking-tight focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600 rounded"
          >
            Hi
          </Link>

          {/* Nav */}
          <nav aria-label="Main navigation">
            <ul className="flex items-center gap-1 md:gap-2">
              {navLinks.map((link) => {
                const isActive = link.href === '/' && pathname === '/'
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600 ${
                        isActive
                          ? 'text-indigo-600 bg-indigo-50'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  )
}

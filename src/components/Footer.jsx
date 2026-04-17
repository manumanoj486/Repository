import Container from './Container'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <Container>
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <span>© 2026 Hi App. Built with React + Tailwind.</span>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="hover:text-gray-800 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600 rounded"
            >
              Privacy
            </a>
            <a
              href="#"
              className="hover:text-gray-800 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600 rounded"
            >
              Terms
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}

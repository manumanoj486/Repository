import { useEffect, useState } from 'react'
import Container from '../components/Container'
import Card from '../components/Card'
import Button from '../components/Button'

export default function Home() {
  const [content, setContent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/data/content.json')
      .then((r) => r.json())
      .then((data) => {
        setContent(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <main className="flex-1 flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-4 text-gray-400">
          <div className="w-8 h-8 border-2 border-indigo-300 border-t-indigo-600 rounded-full animate-spin" />
          <span className="text-sm">Loading…</span>
        </div>
      </main>
    )
  }

  if (!content) {
    return (
      <main className="flex-1 flex items-center justify-center py-20">
        <p className="text-gray-500">Could not load content.</p>
      </main>
    )
  }

  const { hero, cards } = content

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-indigo-50 to-white">
        <Container>
          <div className="flex flex-col items-center text-center gap-6 max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-tight">
              {hero.greeting}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              {hero.tagline}
            </p>
            <Button size="lg" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
              {hero.cta}
            </Button>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section id="features" className="py-12 md:py-16">
        <Container>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center mb-8 md:mb-10">
            What's inside
          </h2>
          {cards.length === 0 ? (
            <p className="text-center text-gray-500">No features listed yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {cards.map((card) => (
                <Card
                  key={card.id}
                  icon={card.icon}
                  title={card.title}
                  description={card.description}
                />
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* About section */}
      <section id="about" className="py-12 md:py-16 bg-gray-50">
        <Container>
          <div className="max-w-2xl mx-auto text-center flex flex-col gap-4">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">About</h2>
            <p className="text-gray-600 leading-relaxed">
              This is a minimal static starter — no backend, no database, no auth. Just
              clean React components, Tailwind CSS, and fast Vite tooling. Fork it, extend
              it, and make it yours.
            </p>
            <div className="flex justify-center gap-3 mt-2">
              <Button variant="secondary" size="md">
                Learn more
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact section */}
      <section id="contact" className="py-12 md:py-16">
        <Container>
          <div className="max-w-md mx-auto bg-white rounded-xl border border-gray-100 shadow-sm p-6 md:p-8 flex flex-col gap-5">
            <h2 className="text-2xl font-semibold text-gray-900">Say hello</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                alert('Thanks for reaching out! (This is a static demo.)')
              }}
              className="flex flex-col gap-4"
              noValidate
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-2 focus:outline-indigo-600 focus:outline-offset-0"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-2 focus:outline-indigo-600 focus:outline-offset-0"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  placeholder="What's on your mind?"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 resize-none focus:outline-2 focus:outline-indigo-600 focus:outline-offset-0"
                />
              </div>
              <Button type="submit" size="md" className="self-start">
                Send message
              </Button>
            </form>
          </div>
        </Container>
      </section>
    </main>
  )
}

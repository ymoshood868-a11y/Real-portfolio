import { Suspense, lazy } from 'react'
import Hero from '../components/Hero'

// Lazy-load below-fold sections for better initial load
const About        = lazy(() => import('../components/About'))
const Skills       = lazy(() => import('../components/Skills'))
const Projects     = lazy(() => import('../components/Projects'))
const Experience   = lazy(() => import('../components/Experience'))
const Testimonials = lazy(() => import('../components/Testimonials'))
const Contact      = lazy(() => import('../components/Contact'))
const Footer       = lazy(() => import('../components/Footer'))

function SectionFallback() {
  return (
    <div
      className="py-24 flex items-center justify-center"
      style={{ color: 'var(--muted)' }}
      role="status"
      aria-label="Loading section"
    >
      <div
        className="w-8 h-8 rounded-full"
        style={{
          border: '2px solid var(--glass-border)',
          borderTopColor: 'var(--accent)',
          animation: 'spin 0.8s linear infinite',
        }}
      />
    </div>
  )
}

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <About />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Skills />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Projects />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Experience />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Testimonials />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Contact />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>
    </main>
  )
}

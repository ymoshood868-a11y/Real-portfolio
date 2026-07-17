import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { testimonials } from '../data/testimonials'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const total = testimonials.length
  const autoRef = useRef(null)

  const goTo = (index) => setCurrent((index + total) % total)
  const next = () => goTo(current + 1)
  const prev = () => goTo(current - 1)

  /* Auto-play */
  const startAuto = () => { autoRef.current = setInterval(next, 5000) }
  const stopAuto  = () => clearInterval(autoRef.current)

  useEffect(() => {
    startAuto()
    return stopAuto
  }, [current])

  return (
    <section
      id="testimonials"
      className="py-24 relative"
      style={{ background: 'var(--bg)' }}
      aria-label="Testimonials section"
    >
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            label="Testimonials"
            title="What Clients"
            highlight="Say"
            description="Real feedback from the people I've had the pleasure of working with."
            center
          />
        </motion.div>

        <div
          className="relative mt-16 overflow-hidden"
          onMouseEnter={stopAuto}
          onMouseLeave={startAuto}
          role="region"
          aria-label="Testimonials carousel"
          aria-roledescription="carousel"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="glass-card p-8 text-center">
                {/* Stars */}
                <div className="flex justify-center mb-1" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="star" aria-hidden="true">★</span>
                  ))}
                </div>

                <blockquote className="mt-4 leading-relaxed text-base italic" style={{ color: 'var(--muted)' }}>
                  "{testimonials[current].quote}"
                </blockquote>

                <div className="mt-6 flex items-center justify-center gap-4">
                  <img
                    src={testimonials[current].avatar}
                    alt={testimonials[current].name}
                    className="w-12 h-12 rounded-full object-cover"
                    style={{ border: '2px solid var(--accent)' }}
                    loading="lazy"
                  />
                  <div className="text-left">
                    <div className="font-heading font-semibold text-sm italic">{testimonials[current].name}</div>
                    <div className="text-xs italic" style={{ color: 'var(--muted)' }}>{testimonials[current].role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[var(--surface-2)]"
              style={{ border: '1px solid var(--glass-border)' }}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} style={{ color: 'var(--text)' }} />
            </button>

            {/* Dots */}
            <div className="flex gap-2" role="tablist" aria-label="Testimonial slides">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Go to testimonial ${i + 1}`}
                  style={{
                    width: i === current ? '1.5rem' : '0.5rem',
                    height: '0.5rem',
                    borderRadius: '9999px',
                    border: 'none',
                    cursor: 'pointer',
                    background: i === current ? 'var(--accent)' : 'var(--surface-3)',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[var(--surface-2)]"
              style={{ border: '1px solid var(--glass-border)' }}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} style={{ color: 'var(--text)' }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

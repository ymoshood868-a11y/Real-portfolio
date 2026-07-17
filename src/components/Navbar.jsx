import { useState, useEffect } from 'react'
import { Sun, Moon, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#stack', label: 'Tech Stack' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#experience', label: 'Experience' },
  { href: '#testimonials', label: 'Testimonials' },
]

export default function Navbar({ isDark, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  /* ── Sticky / active section tracking ─────────────────── */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80)

      const sections = document.querySelectorAll('section[id]')
      const offset = 150
      sections.forEach((sec) => {
        const top = sec.offsetTop - offset
        const bottom = top + sec.offsetHeight
        if (window.scrollY >= top && window.scrollY < bottom) {
          setActiveSection(sec.id)
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Body lock when mobile menu open ───────────────────── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleNavClick = (href) => {
    setMobileOpen(false)
    const target = document.querySelector(href)
    if (target) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav
        id="navbar"
        className="fixed top-0 left-0 right-0 z-[9990] transition-all duration-500"
        style={{
          padding: scrolled ? '0.75rem 0' : '1rem 0',
          background: scrolled ? 'var(--glass-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
        }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
            className="font-script text-3xl"
            style={{ color: 'var(--accent)' }}
            aria-label="Yusuf Moshood – go to top"
          >
            Yusuf
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8" role="list">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                className={`nav-link text-sm font-medium ${activeSection === link.href.slice(1) ? 'active' : ''}`}
                style={{ color: activeSection === link.href.slice(1) ? 'var(--accent)' : 'var(--muted)', transition: 'color 0.3s' }}
                role="listitem"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
              className="btn-primary"
              style={{ padding: '0.625rem 1.5rem', fontSize: '0.8rem' }}
            >
              Contact Me
            </a>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[var(--surface-2)]"
              style={{ border: '1px solid var(--glass-border)' }}
            >
              {isDark
                ? <Sun size={18} style={{ color: 'var(--accent)' }} />
                : <Moon size={18} style={{ color: 'var(--accent)' }} />
              }
            </button>

            <button
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center"
              style={{ border: '1px solid var(--glass-border)' }}
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen
                ? <X size={18} style={{ color: 'var(--text)' }} />
                : <Menu size={18} style={{ color: 'var(--text)' }} />
              }
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Menu ───────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-label="Mobile navigation menu"
          >
            <nav className="text-center flex flex-col gap-2">
              {[{ href: '#home', label: 'Home' }, ...navLinks, { href: '#contact', label: 'Contact' }].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  className="block text-2xl font-semibold py-3 transition-colors duration-300 hover:text-[var(--accent)]"
                  style={{
                    color: 'var(--text)',
                    fontFamily: "'Playfair Display', serif",
                    fontStyle: 'italic',
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

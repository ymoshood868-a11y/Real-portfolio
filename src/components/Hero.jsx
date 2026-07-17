import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail, Twitter, ChevronDown } from 'lucide-react'
import { useTypingEffect } from '../hooks/useTypingEffect'
import heroPhoto from '../assets/WhatsApp Image 2026-07-07 at 11.30.06 AM.jpeg'

const PHRASES = ['Full Stack Developer', 'Vue.js Developer', 'PHP Developer', 'UI/UX Enthusiast']

const FLOAT_ICONS = [
  { icon: '⬡', label: 'Vue', style: { top: '15%', left: '10%', animationDuration: '6s', animationDelay: '0s' } },
  { icon: '{ }', label: 'PHP', style: { top: '25%', right: '12%', animationDuration: '8s', animationDelay: '1s' } },
  { icon: 'JS', label: 'JavaScript', style: { bottom: '20%', left: '15%', animationDuration: '7s', animationDelay: '2s' } },
  { icon: '🔥', label: 'Laravel', style: { bottom: '30%', right: '8%', animationDuration: '9s', animationDelay: '0.5s' } },
  { icon: '⚛', label: 'React', style: { top: '60%', left: '5%', animationDuration: '7.5s', animationDelay: '1.5s' } },
]

/* ── Particle Canvas ─────────────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    const particles = []

    const resize = () => {
      canvas.width = canvas.parentElement.offsetWidth
      canvas.height = canvas.parentElement.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.5
        this.speedY = (Math.random() - 0.5) * 0.5
        this.opacity = Math.random() * 0.4 + 0.1
      }
      update() {
        this.x += this.speedX
        this.y += this.speedY
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset()
      }
      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(212,175,55,${this.opacity})`
        ctx.fill()
      }
    }

    for (let i = 0; i < 80; i++) particles.push(new Particle())

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => { p.update(); p.draw() })
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(212,175,55,${0.06 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animId)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 z-0" aria-hidden="true" />
}

/* ── Hero Component ──────────────────────────────────────────── */
export default function Hero() {
  const typedText = useTypingEffect(PHRASES)

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  }

  const handleNav = (href) => {
    const el = document.querySelector(href)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '5rem' }}
      aria-label="Hero section"
    >
      <ParticleCanvas />
      <div className="glow-orb glow-orb-1" aria-hidden="true" />
      <div className="glow-orb glow-orb-2" aria-hidden="true" />

      {/* Floating tech icons */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {FLOAT_ICONS.map((item) => (
          <div
            key={item.label}
            className="absolute opacity-10 text-3xl"
            style={{ ...item.style, animation: `float ${item.style.animationDuration} ease-in-out infinite ${item.style.animationDelay}` }}
          >
            {item.icon}
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── Left column ─────────────────────────────────── */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                style={{ background: 'var(--accent-glow)', border: '1px solid rgba(212,175,55,0.2)' }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: 'var(--accent)', animation: 'pulseGold 2s ease-in-out infinite' }}
                />
                <span className="text-xs font-medium italic" style={{ color: 'var(--accent)' }}>
                  Available for Hire
                </span>
              </div>
            </motion.div>

            <motion.p variants={itemVariants} className="font-script text-3xl md:text-4xl mb-3" style={{ color: 'var(--accent)' }}>
              Hello, I'm
            </motion.p>

            <motion.h1
              variants={itemVariants}
              style={{ fontSize: 'clamp(2.25rem,5vw,4rem)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em' }}
            >
              Yusuf<br />
              <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Moshood</span>
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="mt-6"
              style={{ fontSize: 'clamp(1.125rem,2.5vw,1.5rem)', fontWeight: 500, fontStyle: 'italic' }}
              aria-live="polite"
              aria-label={`Role: ${typedText}`}
            >
              <span>{typedText}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </motion.div>

            <motion.div variants={itemVariants} className="flourish mt-6">
              <div className="flourish-line" />
              <div className="flourish-diamond" />
              <div className="flourish-line right" />
            </motion.div>

            <motion.p variants={itemVariants} className="mt-4 text-base leading-relaxed max-w-lg italic" style={{ color: 'var(--muted)' }}>
              I craft scalable, high-performance web applications with expertise across the full stack —
              from pixel-perfect frontends with Vue.js &amp; React to robust backends with PHP &amp; Laravel.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={() => handleNav('#projects')}
                className="btn-primary"
                aria-label="View my projects"
              >
                View Projects <ArrowRight size={16} aria-hidden="true" />
              </button>
              <a
                href="/resume.pdf"
                className="btn-secondary"
                download
                aria-label="Download my resume"
              >
                Download Resume <Download size={16} aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-6 mt-10" role="list" aria-label="Social links">
              {[
                { href: 'https://github.com/yusufmoshood', icon: <Github size={20} />, label: 'GitHub' },
                { href: 'https://linkedin.com/in/yusufmoshood', icon: <Linkedin size={20} />, label: 'LinkedIn' },
                { href: 'mailto:yusufmoshood@email.com', icon: <Mail size={20} />, label: 'Email' },
                { href: 'https://twitter.com', icon: <Twitter size={20} />, label: 'Twitter' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="transition-colors duration-300 hover:text-[var(--accent)]"
                  style={{ color: 'var(--muted)' }}
                  aria-label={s.label}
                  role="listitem"
                >
                  {s.icon}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right column: avatar ─────────────────────── */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-full opacity-20"
                style={{ background: 'linear-gradient(135deg,var(--accent),var(--secondary))', filter: 'blur(40px)' }}
                aria-hidden="true"
              />
              <div
                className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden"
                style={{ border: '3px solid var(--accent)', padding: '4px' }}
              >
                <img
                  src={heroPhoto}
                  alt="Yusuf Moshood – Full Stack Developer"
                  className="w-full h-full object-cover rounded-full"
                  loading="eager"
                />
              </div>

              {/* Status badge */}
              <div
                className="absolute -bottom-4 -right-4 glass-card px-4 py-2 flex items-center gap-2"
                style={{ borderRadius: '0.75rem' }}
              >
                <span
                  className="w-3 h-3 rounded-full bg-green-500"
                  style={{ animation: 'pulseGold 2s ease-in-out infinite' }}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium italic">Open to Work</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => handleNav('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce"
        style={{ color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer' }}
        aria-label="Scroll to About section"
      >
        <ChevronDown size={28} aria-hidden="true" />
      </button>
    </section>
  )
}
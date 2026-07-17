import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import aboutPhoto from '../assets/WhatsApp Image 2026-07-07 at 11.32.16 AM.jpeg'

const stats = [
  { value: 50, label: 'Projects Completed' },
  { value: 35, label: 'Clients Served' },
  { value: 20, label: 'Technologies Used' },
  { value: 5,  label: 'Years of Experience' },
]

function Counter({ target }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const displayRef = useRef(null)

  useEffect(() => {
    if (!inView || !displayRef.current) return
    const duration = 2000
    const startTime = performance.now()
    const update = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      displayRef.current.textContent = Math.floor(eased * target) + '+'
      if (progress < 1) requestAnimationFrame(update)
    }
    requestAnimationFrame(update)
  }, [inView, target])

  return (
    <span ref={ref}>
      <span
        ref={displayRef}
        className="font-script"
        style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: 'var(--accent)' }}
      >
        0+
      </span>
    </span>
  )
}

export default function About() {
  const handleNav = () => {
    const el = document.querySelector('#contact')
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' })
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
      opacity: 1, y: 0,
      transition: { duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
    }),
  }

  return (
    <section id="about" className="py-24 relative" style={{ background: 'var(--bg)' }} aria-label="About section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
          >
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-3xl opacity-10"
                style={{ background: 'linear-gradient(135deg,var(--accent),var(--secondary))', filter: 'blur(40px)' }}
                aria-hidden="true"
              />
              <div className="relative rounded-3xl overflow-hidden" style={{ border: '1px solid var(--glass-border)' }}>
                <img
                  src={aboutPhoto}
                  alt="Yusuf Moshood working"
                  className="w-full object-cover"
                  style={{ height: '500px' }}
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 glass-card p-6" style={{ borderRadius: '1rem' }}>
                <div className="font-script text-4xl" style={{ color: 'var(--accent)' }}>5+</div>
                <div className="text-xs italic" style={{ color: 'var(--muted)' }}>Years of Experience</div>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <div>
            <motion.div variants={fadeUp} custom={0} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
              <SectionHeader
                label="About Me"
                title="Passionate Developer,"
                highlight="Crafting Digital Excellence"
              />
            </motion.div>

            {['I\'m Yusuf Moshood, a Full Stack Developer with a deep passion for creating seamless digital experiences. My journey began with curiosity about how things work on the web, and it has evolved into a career dedicated to building scalable, efficient, and beautiful applications.',
              'I specialize in Vue.js, React, PHP, and Laravel — combining modern frontend frameworks with powerful backend architectures. My mission is to bridge the gap between design and functionality, delivering solutions that not only look stunning but perform exceptionally.',
              'Every project I take on is an opportunity to push boundaries, solve complex problems, and create something that makes a real impact. I believe in clean code, thoughtful architecture, and relentless attention to detail.',
            ].map((text, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className="mt-4 leading-relaxed italic"
                style={{ color: 'var(--muted)' }}
              >
                {text}
              </motion.p>
            ))}

            <motion.div variants={fadeUp} custom={4} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
              <button onClick={handleNav} className="btn-primary mt-8 inline-flex" aria-label="Go to contact section">
                Let's Work Together <ArrowRight size={16} aria-hidden="true" />
              </button>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass-card p-6 text-center"
              variants={fadeUp}
              custom={i * 0.5}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
            >
              <Counter target={stat.value} />
              <div className="text-sm mt-2 italic" style={{ color: 'var(--muted)' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

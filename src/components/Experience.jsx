import { motion } from 'framer-motion'
import { Code, Zap, Palette, TrendingUp } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { experiences, services } from '../data/experience'

const SERVICE_ICON_MAP = {
  code: Code,
  zap: Zap,
  palette: Palette,
  'trending-up': TrendingUp,
}

const SERVICE_COLORS = {
  accent:    { bg: 'var(--accent-glow)',        border: 'rgba(212,175,55,0.15)',  color: 'var(--accent)' },
  secondary: { bg: 'var(--secondary-glow)',     border: 'rgba(59,130,246,0.15)', color: 'var(--secondary)' },
  green:     { bg: 'rgba(16,185,129,0.12)',     border: 'rgba(16,185,129,0.15)', color: '#10B981' },
  purple:    { bg: 'rgba(168,85,247,0.12)',     border: 'rgba(168,85,247,0.15)', color: '#A855F7' },
}

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] } },
})

export default function Experience() {
  return (
    <>
      {/* ── Services ───────────────────────────────────────── */}
      <section id="services" className="py-24 relative" style={{ background: 'var(--surface)' }} aria-label="Services section">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeader
              label="What I Do"
              title="Services I"
              highlight="Offer"
              description="Comprehensive development services tailored to bring your digital vision to life."
              center
            />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {services.map((service, i) => {
              const Icon = SERVICE_ICON_MAP[service.icon] || Code
              const c = SERVICE_COLORS[service.color] || SERVICE_COLORS.accent
              return (
                <motion.div
                  key={service.id}
                  className="glass-card p-6"
                  variants={fadeUp(i * 0.1)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: c.bg, border: `1px solid ${c.border}` }}
                    aria-hidden="true"
                  >
                    <Icon size={22} style={{ color: c.color }} />
                  </div>
                  <h3 className="font-heading font-semibold text-base italic mb-3">{service.title}</h3>
                  <p className="text-sm leading-relaxed italic" style={{ color: 'var(--muted)' }}>
                    {service.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Experience Timeline ────────────────────────────── */}
      <section id="experience" className="py-24 relative" style={{ background: 'var(--bg)' }} aria-label="Experience timeline section">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeader
              label="Career Journey"
              title="Professional"
              highlight="Experience"
              description="A track record of delivering scalable solutions and growing as a developer over the years."
            />
          </motion.div>

          <div className="relative mt-16 pl-12" role="list" aria-label="Work experience list">
            {/* vertical line */}
            <div className="timeline-line" aria-hidden="true" />

            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                className="timeline-item relative mb-10"
                variants={fadeUp(i * 0.15)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                role="listitem"
              >
                <div className="timeline-dot" aria-hidden="true" />
                <div className="glass-card p-6 ml-4">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-heading font-semibold text-lg italic">{exp.role}</h3>
                      <p className="text-sm italic" style={{ color: 'var(--accent)' }}>{exp.company}</p>
                    </div>
                    <span
                      className="text-xs px-3 py-1 rounded-full italic flex-shrink-0"
                      style={{ background: 'var(--accent-glow)', color: 'var(--accent)', border: '1px solid rgba(212,175,55,0.2)' }}
                    >
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed italic" style={{ color: 'var(--muted)' }}>
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full italic"
                        style={{ background: 'var(--surface-2)', color: 'var(--muted)', border: '1px solid var(--glass-border)' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

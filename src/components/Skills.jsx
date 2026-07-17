import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Layout, Server, Database, Wrench } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { skillCategories } from '../data/skills'

const ICON_MAP = { layout: Layout, server: Server, database: Database, wrench: Wrench }

const COLOR_MAP = {
  accent:    { bg: 'var(--accent-glow)',              color: 'var(--accent)' },
  secondary: { bg: 'var(--secondary-glow)',           color: 'var(--secondary)' },
  green:     { bg: 'rgba(16,185,129,0.12)',           color: '#10B981' },
  purple:    { bg: 'rgba(168,85,247,0.12)',           color: '#A855F7' },
}

function SkillBar({ name, level }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <div ref={ref}>
      <div className="flex justify-between mb-1">
        <span className="text-sm italic">{name}</span>
        <span className="text-xs" style={{ color: 'var(--accent)' }}>{level}%</span>
      </div>
      <div className="prof-bar-track">
        <div
          className="prof-bar-fill"
          style={{ width: inView ? `${level}%` : '0%' }}
          role="progressbar"
          aria-valuenow={inView ? level : 0}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${name} proficiency`}
        />
      </div>
    </div>
  )
}

function SkillCard({ category, index }) {
  const Icon = ICON_MAP[category.iconName] || Layout
  const colors = COLOR_MAP[category.accentVar] || COLOR_MAP.accent

  return (
    <motion.div
      className="glass-card p-6"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ background: colors.bg }}
          aria-hidden="true"
        >
          <Icon size={20} style={{ color: colors.color }} />
        </div>
        <h3 className="font-heading font-semibold text-lg italic">{category.label}</h3>
      </div>
      <div className="space-y-4">
        {category.skills.map((skill) => (
          <SkillBar key={skill.name} name={skill.name} level={skill.level} />
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="stack" className="py-24 relative" style={{ background: 'var(--surface)' }} aria-label="Tech stack section">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            label="Tech Stack"
            title="Technologies I"
            highlight="Master"
            description="A comprehensive toolkit built over years of real-world experience, delivering production-grade applications."
            center
          />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

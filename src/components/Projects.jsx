import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { projects } from '../data/projects'

const TAG_COLORS = {
  accent:    { bg: 'var(--accent-glow)',        color: 'var(--accent)' },
  secondary: { bg: 'var(--secondary-glow)',     color: 'var(--secondary)' },
  green:     { bg: 'rgba(16,185,129,0.12)',     color: '#10B981' },
  purple:    { bg: 'rgba(168,85,247,0.12)',     color: '#A855F7' },
}

const FILTERS = ['All', 'Vue.js', 'React', 'Laravel', 'PHP', 'Node.js']

function ProjectCard({ project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="glass-card overflow-hidden group"
      aria-label={`Project: ${project.title}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '16/10' }}>
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* Hover overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6"
          aria-hidden="true"
        >
          <div className="flex gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}
              aria-label={`View live demo of ${project.title}`}
            >
              <ExternalLink size={14} /> Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }}
              aria-label={`View GitHub source of ${project.title}`}
            >
              <Github size={14} /> GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <h3 className="font-heading font-semibold text-lg mb-2 italic">{project.title}</h3>
        <p className="text-sm leading-relaxed mb-4 italic" style={{ color: 'var(--muted)' }}>
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => {
            const c = TAG_COLORS[tag.color] || TAG_COLORS.accent
            return (
              <span
                key={tag.label}
                className="text-xs px-2.5 py-1 rounded-full italic"
                style={{ background: c.bg, color: c.color }}
              >
                {tag.label}
              </span>
            )
          })}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.tags.some((t) => t.label === activeFilter))

  return (
    <section id="projects" className="py-24 relative" style={{ background: 'var(--bg)' }} aria-label="Projects section">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            label="Featured Projects"
            title="My Recent"
            highlight="Work"
            description="A selection of projects that showcase my expertise in building full-stack, production-ready applications."
            center
          />
        </motion.div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mt-10" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={activeFilter === f ? 'btn-primary' : 'btn-secondary'}
              style={{ padding: '0.5rem 1.25rem', fontSize: '0.8rem' }}
              aria-pressed={activeFilter === f}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center italic mt-12" style={{ color: 'var(--muted)' }}>
            No projects found for this filter.
          </p>
        )}
      </div>
    </section>
  )
}

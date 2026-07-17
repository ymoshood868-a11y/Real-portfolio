/**
 * Reusable section header with script label, title, flourish and description.
 */
export default function SectionHeader({ label, title, highlight, description, center = false }) {
  const alignClass = center ? 'text-center' : ''
  const flourishClass = center ? 'justify-center' : ''
  const descClass = center ? 'mx-auto' : ''

  return (
    <div className={alignClass}>
      <p className="section-label">{label}</p>
      <h2 className="section-title">
        {title}{' '}
        {highlight && <span style={{ color: 'var(--accent)' }}>{highlight}</span>}
      </h2>
      <div className={`flourish ${flourishClass}`}>
        <div className="flourish-line" />
        <div className="flourish-diamond" />
        <div className="flourish-line right" />
      </div>
      {description && (
        <p className={`section-desc mt-4 ${descClass}`}>{description}</p>
      )}
    </div>
  )
}

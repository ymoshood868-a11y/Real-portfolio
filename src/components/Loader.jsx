import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 15 + 5
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setDone(true)
            document.body.style.overflow = ''
          }, 600)
          return 100
        }
        return next
      })
    }, 200)

    return () => {
      clearInterval(interval)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: '#0a0a0a',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          role="status"
          aria-label="Loading portfolio"
        >
          <div
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: '4rem',
              background: 'linear-gradient(135deg, #D4AF37, #F5E6A3, #D4AF37)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '2rem',
              animation: 'pulseGold 2s ease-in-out infinite',
            }}
            aria-hidden="true"
          >
            Yusuf Moshood
          </div>

          <div style={{ width: '200px', height: '3px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${progress}%`,
                borderRadius: '2px',
                background: 'linear-gradient(90deg, #D4AF37, #F5E6A3)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>

          <p
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '0.75rem',
              color: '#9CA3AF',
              marginTop: '1rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontStyle: 'italic',
            }}
            aria-live="polite"
          >
            Crafting Excellence
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

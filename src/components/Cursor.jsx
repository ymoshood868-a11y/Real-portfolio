import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0
    let animId

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15
      ringY += (mouseY - ringY) * 0.15

      if (dotRef.current) {
        dotRef.current.style.left = mouseX - 4 + 'px'
        dotRef.current.style.top  = mouseY - 4 + 'px'
      }
      if (ringRef.current) {
        ringRef.current.style.left = ringX + 'px'
        ringRef.current.style.top  = ringY + 'px'
      }
      animId = requestAnimationFrame(animate)
    }

    const addHover = (el) => {
      el.addEventListener('mouseenter', () => ringRef.current?.classList.add('hover'))
      el.addEventListener('mouseleave', () => ringRef.current?.classList.remove('hover'))
    }

    document.addEventListener('mousemove', onMove)
    animate()

    const targets = document.querySelectorAll('a, button, .glass-card, input, textarea')
    targets.forEach(addHover)

    // Re-attach on future DOM changes (simple approach)
    const mo = new MutationObserver(() => {
      document.querySelectorAll('a, button, .glass-card, input, textarea').forEach(addHover)
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(animId)
      mo.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  )
}

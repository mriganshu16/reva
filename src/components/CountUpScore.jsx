import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CountUpScore({ value, className = '' }) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const start = display
    const end = value
    if (start === end) return

    const duration = 400
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(start + (end - start) * eased)
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [value])

  const formatted = value > 0 ? `${display.toFixed(1)}/10` : '—/10'

  return (
    <motion.span
      key={Math.round(value * 10)}
      className={className}
      initial={{ scale: 1.1 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {formatted}
    </motion.span>
  )
}

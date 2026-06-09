import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const COLORS = ['#C9A8F5', '#FF7EB3', '#E8B84B', '#4ECDC4', '#F5EEF8', '#FF6B6B']

function Particle({ i }) {
  const x = (Math.random() - 0.5) * 280
  const delay = Math.random() * 0.3
  const color = COLORS[i % COLORS.length]
  const size = 4 + Math.random() * 6
  const isCircle = i % 3 === 0

  return (
    <motion.span
      className="pointer-events-none absolute left-1/2 top-1/3"
      style={{
        width: size,
        height: isCircle ? size : size * 0.5,
        backgroundColor: color,
        borderRadius: isCircle ? '50%' : '2px',
      }}
      initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
      animate={{
        x,
        y: [0, -80 - Math.random() * 120, 200 + Math.random() * 100],
        opacity: [1, 1, 0],
        rotate: Math.random() * 720 - 360,
        scale: [1, 1.2, 0.5],
      }}
      transition={{ duration: 1.8 + Math.random() * 0.8, delay, ease: 'easeOut' }}
    />
  )
}

export default function Confetti({ trigger, onDone }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (!trigger) return
    setShow(true)
    const t = setTimeout(() => {
      setShow(false)
      onDone?.()
    }, 2200)
    return () => clearTimeout(t)
  }, [trigger, onDone])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
        >
          {Array.from({ length: 36 }, (_, i) => (
            <Particle key={`${trigger}-${i}`} i={i} />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

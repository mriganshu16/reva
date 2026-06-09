import { motion } from 'framer-motion'

const ORBS = [
  { x: '10%', y: '15%', size: 120, color: '#C9A8F5', delay: 0 },
  { x: '75%', y: '25%', size: 80, color: '#FF7EB3', delay: 0.5 },
  { x: '60%', y: '70%', size: 100, color: '#E8B84B', delay: 1 },
  { x: '20%', y: '80%', size: 60, color: '#4ECDC4', delay: 1.5 },
]

const FLOATERS = ['✨', '👗', '💅', '🪞', '🌸', '💫']

export default function AmbientBackground({ intensity = 'normal' }) {
  const opacity = intensity === 'strong' ? 0.35 : 0.2

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            background: orb.color,
            opacity,
          }}
          animate={{
            x: [0, 20, -10, 0],
            y: [0, -15, 10, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            delay: orb.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {FLOATERS.map((emoji, i) => (
        <motion.span
          key={emoji}
          className="absolute text-lg opacity-20"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -12, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 4 + i * 0.7,
            repeat: Infinity,
            delay: i * 0.4,
          }}
        >
          {emoji}
        </motion.span>
      ))}
    </div>
  )
}

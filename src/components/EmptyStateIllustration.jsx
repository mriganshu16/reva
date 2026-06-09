import { motion } from 'framer-motion'

const ILLUSTRATIONS = {
  tops: (
    <svg viewBox="0 0 120 120" className="h-28 w-28">
      <motion.path
        d="M40 28 L60 20 L80 28 L88 50 L84 95 L36 95 L32 50 Z"
        fill="#C9A8F5"
        fillOpacity="0.3"
        stroke="#C9A8F5"
        strokeWidth="1.5"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <path d="M48 50 L48 65 M72 50 L72 65" stroke="#C9A8F5" strokeWidth="1.5" opacity="0.6" />
      <circle cx="60" cy="38" r="3" fill="#FF7EB3" opacity="0.8" />
    </svg>
  ),
  bottoms: (
    <svg viewBox="0 0 120 120" className="h-28 w-28">
      <motion.path
        d="M42 30 L78 30 L82 55 L72 100 L60 100 L60 60 L48 100 L38 55 Z"
        fill="#4ECDC4"
        fillOpacity="0.25"
        stroke="#4ECDC4"
        strokeWidth="1.5"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2.8, repeat: Infinity }}
      />
    </svg>
  ),
  dresses: (
    <svg viewBox="0 0 120 120" className="h-32 w-32">
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 3.2, repeat: Infinity }}>
        <path
          d="M52 22 Q60 18 68 22 L74 38 Q76 42 74 48 L82 100 L38 100 L46 48 Q44 42 46 38 Z"
          fill="#FF7EB3"
          fillOpacity="0.35"
          stroke="#FF7EB3"
          strokeWidth="1.5"
        />
        <path d="M52 38 Q60 44 68 38" fill="none" stroke="#FF7EB3" strokeWidth="1" opacity="0.7" />
        <ellipse cx="60" cy="28" rx="8" ry="4" fill="#C9A8F5" opacity="0.5" />
        <path d="M46 70 Q60 78 74 70" fill="none" stroke="#FF7EB3" strokeWidth="1" opacity="0.5" />
      </motion.g>
    </svg>
  ),
  ethnic: (
    <svg viewBox="0 0 120 120" className="h-32 w-32">
      <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 3.5, repeat: Infinity }}>
        <path d="M55 20 L70 30 L78 100 L42 100 L50 30 Z" fill="#E8B84B" fillOpacity="0.3" stroke="#E8B84B" strokeWidth="1.5" />
        <path d="M55 35 Q65 55 70 75" fill="none" stroke="#E8B84B" strokeWidth="1.2" opacity="0.7" />
        <path d="M30 40 Q45 50 55 45 L55 100" fill="#8B3A3A" fillOpacity="0.25" stroke="#8B3A3A" strokeWidth="1" />
      </motion.g>
    </svg>
  ),
  accessories: (
    <svg viewBox="0 0 120 120" className="h-28 w-28">
      <motion.g animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity }}>
        <circle cx="60" cy="50" r="18" fill="none" stroke="#E8B84B" strokeWidth="2" opacity="0.7" />
        <circle cx="60" cy="72" r="6" fill="#E8B84B" opacity="0.5" />
        <rect x="35" y="85" width="50" height="20" rx="4" fill="#C9A8F5" fillOpacity="0.3" stroke="#C9A8F5" strokeWidth="1.5" />
      </motion.g>
    </svg>
  ),
}

export default function EmptyStateIllustration({ category }) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      className="flex items-center justify-center"
    >
      {ILLUSTRATIONS[category] || ILLUSTRATIONS.tops}
    </motion.div>
  )
}

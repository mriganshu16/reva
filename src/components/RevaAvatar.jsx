import { motion } from 'framer-motion'

const SIZES = {
  sm: { box: 36, face: 28 },
  md: { box: 52, face: 40 },
  lg: { box: 80, face: 64 },
  xl: { box: 110, face: 88 },
}

export default function RevaAvatar({ size = 'md', mood = 'happy', floating = false, className = '' }) {
  const s = SIZES[size] || SIZES.md

  const mouth =
    mood === 'happy' ? 'M11 20 Q16 25 21 20' :
    mood === 'sassy' ? 'M12 22 Q16 19 20 22' :
    mood === 'thinking' ? 'M13 21 L19 21' :
    'M11 21 Q16 24 21 21'

  const avatar = (
    <motion.div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: s.box, height: s.box }}
      animate={floating ? { y: [0, -6, 0], rotate: [0, 2, -2, 0] } : {}}
      transition={floating ? { duration: 3.5, repeat: Infinity, ease: 'easeInOut' } : {}}
    >
      <div
        className="absolute inset-0 rounded-full opacity-60 blur-md"
        style={{ background: 'linear-gradient(135deg, #C9A8F5, #FF7EB3)' }}
      />
      <div
        className="relative flex items-center justify-center rounded-full border-2 border-white/20 shadow-lg"
        style={{
          width: s.box,
          height: s.box,
          background: 'linear-gradient(145deg, #C9A8F5 0%, #FF7EB3 55%, #E8B84B 100%)',
        }}
      >
        <svg width={s.face} height={s.face} viewBox="0 0 32 32" fill="none">
          <ellipse cx="16" cy="18" rx="10" ry="9" fill="#F5D5A8" />
          <path d="M6 14 Q16 4 26 14" fill="#1A1818" opacity="0.9" />
          <circle cx="11" cy="15" r="1.8" fill="#1A1818" />
          <circle cx="21" cy="15" r="1.8" fill="#1A1818" />
          {mood === 'happy' && <circle cx="8" cy="18" r="2" fill="#FF7EB3" opacity="0.35" />}
          {mood === 'happy' && <circle cx="24" cy="18" r="2" fill="#FF7EB3" opacity="0.35" />}
          <path d={mouth} stroke="#1A1818" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          {mood === 'thinking' && (
            <motion.circle
              cx="24" cy="8" r="2"
              fill="#E8B84B"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
          )}
          <ellipse cx="16" cy="8" rx="3" ry="1.5" fill="#E8B84B" opacity="0.8" />
        </svg>
        <motion.span
          className="absolute -top-1 -right-1 text-xs"
          animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ✨
        </motion.span>
      </div>
    </motion.div>
  )

  return avatar
}

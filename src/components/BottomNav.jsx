import { motion } from 'framer-motion'
import TapButton from './TapButton'

const TABS = [
  { id: 'style', label: 'Style', emoji: '✨' },
  { id: 'wardrobe', label: 'Wardrobe', emoji: '👗' },
  { id: 'history', label: 'History', emoji: '📖' },
  { id: 'settings', label: 'Settings', emoji: '⚙️' },
]

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="flex shrink-0 items-center justify-around border-t border-[#2E2640] bg-[#16121C] px-2 py-2 pb-[max(8px,env(safe-area-inset-bottom))]">
      {TABS.map((tab) => {
        const isActive = active === tab.id
        return (
          <TapButton
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className="flex flex-1 flex-col items-center gap-0.5 py-1"
          >
            <motion.span
              className="text-lg"
              animate={isActive ? { scale: [1, 1.2, 1], y: [0, -2, 0] } : { scale: 1, y: 0 }}
              transition={isActive ? { duration: 0.4 } : {}}
            >
              {tab.emoji}
            </motion.span>
            <motion.span
              className={`text-[10px] font-medium ${isActive ? 'text-[#C9A8F5]' : 'text-[#7A6E8A]'}`}
              animate={{ color: isActive ? '#C9A8F5' : '#7A6E8A' }}
            >
              {tab.label}
            </motion.span>
          </TapButton>
        )
      })}
    </nav>
  )
}

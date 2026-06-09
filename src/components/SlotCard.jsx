import { motion } from 'framer-motion'
import FabricSwatch from './FabricSwatch'
import { SLOT_EMOJIS, SLOT_LABELS } from '../utils/constants'

export default function SlotCard({
  slotKey,
  item,
  isActive,
  glow,
  onTap,
  onRemove,
  justDropped,
}) {
  const glowStyles = {
    active: 'ring-2 ring-[#C9A8F5]',
    great: 'shadow-[0_0_12px_#4ECDC4] ring-2 ring-[#4ECDC4]',
    clash: 'shadow-[0_0_12px_#FF6B6B] ring-2 ring-[#FF6B6B]',
  }

  let ringClass = ''
  if (isActive) ringClass = glowStyles.active
  else if (glow === 'great') ringClass = glowStyles.great
  else if (glow === 'clash') ringClass = glowStyles.clash

  const handleTap = () => {
    if (item) onRemove()
    else onTap()
  }

  if (item) {
    const card = (
      <motion.div
        layout
        className={`relative rounded-[14px] ${ringClass}`}
        style={{ transition: 'box-shadow 400ms ease, ring-color 400ms ease' }}
        initial={justDropped ? { scale: 0 } : false}
        animate={{ scale: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 14 }}
        onClick={handleTap}
      >
        <FabricSwatch
          item={item}
          category={item._category}
          size="slot"
          showLabels
          onRemove={onRemove}
        />
      </motion.div>
    )
    return card
  }

  return (
    <motion.button
      type="button"
      layout
      onClick={handleTap}
      className={`flex flex-col items-center ${ringClass}`}
      whileTap={{ scale: 0.95 }}
    >
      <div
        className="flex items-center justify-center rounded-[14px] border-[1.5px] border-dashed border-[#2E2640] bg-[#16121C]"
        style={{ width: 68, height: 82 }}
      >
        <span className="text-xl">{SLOT_EMOJIS[slotKey]}</span>
      </div>
      <span className="mt-1 text-[9px] text-[#7A6E8A]">{SLOT_LABELS[slotKey]}</span>
    </motion.button>
  )
}

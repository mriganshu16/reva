import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import RevaAvatar from './RevaAvatar'
import RevaChat from './RevaChat'
import { REVA_IDLE_BUBBLES } from '../utils/chatFallback'

export default function FlyingReva({ defaultOpen = false, onChatOpened }) {
  const [chatOpen, setChatOpen] = useState(defaultOpen)

  useEffect(() => {
    if (defaultOpen) {
      setChatOpen(true)
      onChatOpened?.()
    }
  }, [defaultOpen, onChatOpened])
  const [bubble, setBubble] = useState(null)
  const [bubbleVisible, setBubbleVisible] = useState(false)

  useEffect(() => {
    if (chatOpen) {
      setBubbleVisible(false)
      return undefined
    }

    const showBubble = () => {
      const text = REVA_IDLE_BUBBLES[Math.floor(Math.random() * REVA_IDLE_BUBBLES.length)]
      setBubble(text)
      setBubbleVisible(true)
      setTimeout(() => setBubbleVisible(false), 3500)
    }

    const initial = setTimeout(showBubble, 4000)
    const interval = setInterval(showBubble, 12000)
    return () => {
      clearTimeout(initial)
      clearInterval(interval)
    }
  }, [chatOpen])

  return (
    <>
      <motion.div
        className="fixed z-50"
        style={{ right: 'max(16px, calc(50% - 215px + 16px))', bottom: 88 }}
        drag
        dragConstraints={{ top: -200, bottom: 0, left: -120, right: 120 }}
        dragElastic={0.2}
        whileDrag={{ scale: 1.08 }}
      >
        <AnimatePresence>
          {bubbleVisible && !chatOpen && bubble && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 10 }}
              className="absolute -top-2 right-full mr-2 w-36 rounded-[14px] border border-[#2E2640] bg-[#1F1A28] px-3 py-2 text-[11px] leading-snug text-[#F5EEF8] shadow-lg"
            >
              {bubble}
              <div className="absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 rotate-45 border-r border-t border-[#2E2640] bg-[#1F1A28]" />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setChatOpen(true)}
          className="relative"
          animate={{
            y: [0, -8, 0],
            rotate: [0, 3, -3, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            style={{ background: 'linear-gradient(135deg, #C9A8F5, #FF7EB3)' }}
          />
          <div className="relative rounded-full border-2 border-[#C9A8F5]/50 p-0.5 shadow-[0_4px_24px_rgba(201,168,245,0.4)]">
            <RevaAvatar size="md" mood="happy" />
          </div>
          <motion.span
            className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF7EB3] text-[9px] font-bold text-white"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            !
          </motion.span>
        </motion.button>
      </motion.div>

      <RevaChat open={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  )
}

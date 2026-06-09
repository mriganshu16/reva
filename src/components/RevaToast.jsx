import { motion, AnimatePresence } from 'framer-motion'
import RevaAvatar from './RevaAvatar'

export default function RevaToast({ message, visible, onDismiss }) {
  return (
    <AnimatePresence>
      {visible && message && (
        <motion.div
          initial={{ opacity: 0, y: -30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          className="fixed left-1/2 top-16 z-[75] w-[calc(100%-32px)] max-w-[398px] -translate-x-1/2"
        >
          <div className="flex items-start gap-3 rounded-[20px] border border-[#C9A8F5]/40 bg-[#1F1A28]/95 px-4 py-3 shadow-[0_8px_32px_rgba(201,168,245,0.25)] backdrop-blur-md">
            <RevaAvatar size="sm" mood="happy" floating />
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-medium uppercase tracking-wide text-[#C9A8F5]">Reva says</p>
              <p className="mt-0.5 text-sm leading-snug text-[#F5EEF8]">{message}</p>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              className="shrink-0 text-[#7A6E8A] text-sm"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

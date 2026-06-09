import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import RevaAvatar from './RevaAvatar'
import { useApp } from '../context/AppContext'
import { getSessionGreeting, getDailyCheckin } from '../utils/checkins'
import { loadLastCheckin, saveLastCheckin } from '../utils/storage'

export default function RevaGreeting() {
  const { profile } = useApp()
  const name = profile?.name || ''
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const [type, setType] = useState('greeting')

  useEffect(() => {
    if (!name.trim()) return

    const today = new Date().toDateString()
    const lastCheckin = loadLastCheckin()
    let msg
    let msgType = 'greeting'

    if (lastCheckin !== today) {
      msg = getDailyCheckin(name)
      msgType = 'checkin'
      saveLastCheckin(today)
    } else {
      msg = getSessionGreeting(name)
    }

    setMessage(msg)
    setType(msgType)
    setVisible(true)

    const hide = setTimeout(() => setVisible(false), 5000)
    return () => clearTimeout(hide)
  }, [name])

  if (!name.trim()) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -16, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -8, height: 0 }}
          className="relative z-20 mx-4 mt-3 overflow-hidden"
        >
          <div className="flex items-center gap-3 rounded-[16px] border border-[#C9A8F5]/30 bg-gradient-to-r from-[#C9A8F5]/15 to-[#FF7EB3]/10 px-3 py-2.5">
            <RevaAvatar size="sm" mood="happy" />
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-medium uppercase tracking-wider text-[#C9A8F5]">
                {type === 'checkin' ? 'Daily check-in' : 'Hey you'}
              </p>
              <p className="text-xs leading-snug text-[#F5EEF8]">{message}</p>
            </div>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="text-[#7A6E8A] text-xs"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import { motion } from 'framer-motion'
import TapButton from '../components/TapButton'
import RevaAvatar from '../components/RevaAvatar'
import AmbientBackground from '../components/AmbientBackground'
import { useApp } from '../context/AppContext'

const FLOATING_ITEMS = [
  { emoji: '👗', x: '8%', y: '18%', delay: 0 },
  { emoji: '👠', x: '82%', y: '22%', delay: 0.3 },
  { emoji: '💍', x: '12%', y: '72%', delay: 0.6 },
  { emoji: '👜', x: '78%', y: '68%', delay: 0.9 },
]

export default function Splash() {
  const { setPhase, setOpenChatOnMain, profile } = useApp()
  const userName = profile?.name?.trim()

  const goStyle = () => setPhase('onboarding')
  const goChat = () => {
    setOpenChatOnMain(true)
    setPhase('main')
  }
  const skip = () => setPhase('main')

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <AmbientBackground intensity="strong" />

      {FLOATING_ITEMS.map((item) => (
        <motion.span
          key={item.emoji}
          className="pointer-events-none absolute text-2xl"
          style={{ left: item.x, top: item.y }}
          animate={{ y: [0, -14, 0], rotate: [0, 8, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: item.delay }}
        >
          {item.emoji}
        </motion.span>
      ))}

      <div className="relative z-10 flex flex-1 flex-col items-center px-6 pt-10 pb-8">
        <motion.div
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 16 }}
        >
          <RevaAvatar size="xl" mood="happy" floating />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="font-syne mt-4 text-[42px] leading-none text-[#F5EEF8]"
        >
          {userName ? `Hey ${userName}` : 'Reva'}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.4 }}
          className="mt-3 text-center text-[15px] leading-relaxed text-[#F5EEF8]"
        >
          {userName ? (
            <>
              Welcome back! Style your fit <span className="text-[#C9A8F5]">✨</span>
              <br />
              or yap with your fashion bestie
            </>
          ) : (
            <>
              Style your fit <span className="text-[#C9A8F5]">✨</span>
              <br />
              or yap with your fashion bestie
            </>
          )}
          <br />
          <span className="text-[#7A6E8A]">(auntie energy optional </span>
          <span className="text-[#FF7EB3]">💀</span>
          <span className="text-[#7A6E8A]">)</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-8 w-full space-y-3"
        >
          <TapButton
            onClick={goStyle}
            className="group relative w-full overflow-hidden rounded-[20px] border-[1.5px] border-[#C9A8F5] bg-[#C9A8F5]/10 py-4 text-left px-5"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#C9A8F5]/20 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
            <p className="relative font-syne text-base text-[#F5EEF8]">Build my wardrobe 👗</p>
            <p className="relative mt-0.5 text-xs text-[#7A6E8A]">Mix, match & get roasted with love</p>
          </TapButton>

          <TapButton
            onClick={goChat}
            className="group relative w-full overflow-hidden rounded-[20px] border-[1.5px] border-[#FF7EB3]/50 bg-[#FF7EB3]/10 py-4 text-left px-5"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#FF7EB3]/15 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
            />
            <p className="relative font-syne text-base text-[#F5EEF8]">Just chat with Reva 💬</p>
            <p className="relative mt-0.5 text-xs text-[#7A6E8A]">Bestie mode or full auntie — your call</p>
          </TapButton>

          <TapButton onClick={skip} className="w-full py-3 text-sm text-[#7A6E8A]">
            Skip for now →
          </TapButton>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-auto text-center text-[10px] text-[#7A6E8A]"
        >
          Reva floats around once you&apos;re in — tap her anytime ✨
        </motion.p>
      </div>
    </div>
  )
}

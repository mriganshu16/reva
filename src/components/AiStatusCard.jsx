import { motion } from 'framer-motion'

export default function AiStatusCard() {
  return (
    <div className="rounded-[20px] border-[1.5px] border-[#4ECDC4]/30 bg-gradient-to-br from-[#4ECDC4]/10 to-[#16121C] p-4">
      <div className="flex items-center gap-3">
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#4ECDC4]/20">
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-[#4ECDC4]"
            animate={{ scale: [1, 1.3, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.span
            className="h-3 w-3 rounded-full bg-[#4ECDC4]"
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
        <div>
          <p className="font-syne text-sm text-[#4ECDC4]">Reva AI is live</p>
          <p className="text-xs text-[#7A6E8A]">Connected & ready to style you ✨</p>
        </div>
      </div>
      <motion.p
        className="mt-3 text-[11px] leading-relaxed text-[#7A6E8A]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Your personal stylist brain is online — outfit reactions, chat, and full advice are all powered up.
      </motion.p>
    </div>
  )
}

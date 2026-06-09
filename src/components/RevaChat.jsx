import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import RevaAvatar from './RevaAvatar'
import TapButton from './TapButton'
import TypingIndicator from './TypingIndicator'
import { useApp } from '../context/AppContext'
import { fetchCasualChat } from '../utils/grok'
import { getOfflineChatReply, CHAT_QUICK_PROMPTS } from '../utils/chatFallback'
import { saveChat, saveChatMode } from '../utils/storage'

export default function RevaChat({ open, onClose }) {
  const { chatMessages, setChatMessages, chatMode, setChatMode, profile } = useApp()
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [chatMessages, loading, open])

  const sendMessage = async (text) => {
    const trimmed = text.trim()
    if (!trimmed || loading) return

    const userMsg = { id: `u${Date.now()}`, role: 'user', text: trimmed }
    const next = [...chatMessages, userMsg]
    setChatMessages(next)
    setInput('')
    setLoading(true)

    try {
      const reply = await fetchCasualChat(
        next.map((m) => ({ role: m.role, text: m.text })),
        profile,
        chatMode,
      )
      const botMsg = { id: `r${Date.now()}`, role: 'assistant', text: reply.trim() }
      const updated = [...next, botMsg]
      setChatMessages(updated)
      saveChat(updated)
    } catch {
      const fallback = getOfflineChatReply(chatMode, trimmed)
      const botMsg = { id: `r${Date.now()}`, role: 'assistant', text: fallback }
      const updated = [...next, botMsg]
      setChatMessages(updated)
      saveChat(updated)
    } finally {
      setLoading(false)
    }
  }

  const toggleMode = (mode) => {
    setChatMode(mode)
    saveChatMode(mode)
  }

  return (
    <AnimatePresence>
      {open && (
      <>
      <motion.div
        key="chat-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] bg-black/50"
        onClick={onClose}
      />
      <motion.div
        key="chat-panel"
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className="fixed bottom-0 left-1/2 z-[70] flex w-full max-w-[430px] -translate-x-1/2 flex-col rounded-t-[24px] border border-[#2E2640] border-b-0 bg-[#16121C]"
        style={{ height: 'min(78vh, 620px)' }}
      >
        <div className="flex items-center gap-3 border-b border-[#2E2640] px-4 py-3">
          <RevaAvatar size="sm" mood={loading ? 'thinking' : chatMode === 'auntie' ? 'sassy' : 'happy'} />
          <div className="flex-1">
            <p className="font-syne text-sm text-[#F5EEF8]">Chat with Reva</p>
            <p className="text-[10px] text-[#7A6E8A]">
              {chatMode === 'auntie' ? 'Auntie mode — zero filter 💀' : 'Bestie mode — soft chaos ✨'}
            </p>
          </div>
          <button type="button" onClick={onClose} className="text-[#7A6E8A] text-lg">✕</button>
        </div>

        <div className="flex gap-2 px-4 py-2">
          {['bestie', 'auntie'].map((m) => (
            <TapButton
              key={m}
              onClick={() => toggleMode(m)}
              className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                chatMode === m
                  ? 'bg-[#C9A8F5]/20 text-[#C9A8F5] border border-[#C9A8F5]/50'
                  : 'border border-[#2E2640] text-[#7A6E8A]'
              }`}
            >
              {m === 'bestie' ? 'Bestie ✨' : 'Auntie 💀'}
            </TapButton>
          ))}
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-2 space-y-3">
          {chatMessages.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[16px] border border-[#2E2640] bg-[#1F1A28] p-4 text-center"
            >
              <RevaAvatar size="md" mood="happy" floating className="mx-auto" />
              <p className="mt-3 text-sm text-[#F5EEF8]">
                {chatMode === 'auntie'
                  ? "Arre beta, Reva is here. Fashion advice, life advice, or just gossip — speak."
                  : "Hii bestie!! Style crisis? Outfit drama? Or just wanna yap? I'm all ears 💕"}
              </p>
            </motion.div>
          )}

          <AnimatePresence>
            {chatMessages.map((msg, i) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: i > chatMessages.length - 2 ? 0.05 : 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start gap-2'}`}
              >
                {msg.role === 'assistant' && <RevaAvatar size="sm" mood="happy" />}
                <div
                  className={`max-w-[80%] rounded-[16px] px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#C9A8F5] text-[#0C0A0E] rounded-br-sm'
                      : 'bg-[#1F1A28] text-[#F5EEF8] border border-[#2E2640] rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <div className="flex items-center gap-2">
              <RevaAvatar size="sm" mood="thinking" />
              <div className="rounded-[16px] border border-[#2E2640] bg-[#1F1A28] px-4 py-3">
                <TypingIndicator />
              </div>
            </div>
          )}
        </div>

        <div className="shrink-0 border-t border-[#2E2640] px-3 py-2">
          <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1">
            {CHAT_QUICK_PROMPTS.map((p) => (
              <TapButton
                key={p.label}
                onClick={() => sendMessage(p.label)}
                className="shrink-0 rounded-full border border-[#2E2640] bg-[#1F1A28] px-2.5 py-1 text-[10px] text-[#C9A8F5]"
              >
                {p.emoji} {p.label}
              </TapButton>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
            className="flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={chatMode === 'auntie' ? 'Bol beta...' : 'Spill bestie...'}
              className="flex-1 rounded-full border border-[#2E2640] bg-[#1F1A28] px-4 py-2.5 text-sm text-[#F5EEF8] outline-none focus:border-[#C9A8F5]"
            />
            <TapButton
              type="submit"
              disabled={!input.trim() || loading}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#C9A8F5] to-[#FF7EB3] text-[#0C0A0E] disabled:opacity-40"
            >
              ↑
            </TapButton>
          </form>
        </div>
      </motion.div>
      </>
      )}
    </AnimatePresence>
  )
}

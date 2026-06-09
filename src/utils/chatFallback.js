const BESTIE = [
  "Okay bestie spill — what's the vibe today? Wedding? Revenge arc? Grocery run?",
  "Literally obsessed that you opened me instead of Pinterest. Icon behaviour.",
  "Tell me everything. Is this about an outfit or about that one person? 👀",
  "No cap, your wardrobe has potential. Let's unlock main character energy.",
  "I'm here for the yap AND the slay. What's on your mind?",
]

const AUNTIE = [
  "Beta, sit. Tell Reva what's troubling your fashion sense today.",
  "Arre, you came to me — good. At least someone has taste in this family.",
  "Haan haan, speak. Is it a wedding outfit or are you dressing for someone's jealousy?",
  "Listen carefully — I have seen three generations dress badly. I won't let you be fourth.",
  "Chai in hand, judgement ready. What do you need, beta?",
]

export function getOfflineChatReply(mode, userMsg) {
  const pool = mode === 'auntie' ? AUNTIE : BESTIE
  const lower = userMsg.toLowerCase()

  if (lower.includes('wear') || lower.includes('outfit'))
    return mode === 'auntie'
      ? "Beta, for daily? Keep it simple — kurta with well-fitted bottoms. Don't overdo the drama before lunch."
      : "Ooh outfit crisis! Tell me the occasion and I'll cook something fire 🔥"

  if (lower.includes('colour') || lower.includes('color'))
    return mode === 'auntie'
      ? "Colours matter beta. Warm skin? Go maroon, mustard, bottle green. Cool tones? Navy and lavender. Simple."
      : "Colour theory is literally my Roman empire. What pieces are we working with?"

  if (lower.includes('wedding'))
    return mode === 'auntie'
      ? "Wedding? Silk or georgette. No cheap shine. And please — one statement piece only. Not everything at once."
      : "Wedding szn!! Ethnic glam or fusion queen? I need deets before I start hyping you up ✨"

  if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey'))
    return mode === 'auntie'
      ? "Haan beta, Reva is here. Don't waste my time — what do you need?"
      : "Hiii bestie!! 💕 Ready to serve looks or just need emotional support about your closet?"

  return pool[Math.floor(Math.random() * pool.length)]
}

export const CHAT_QUICK_PROMPTS = [
  { label: 'What should I wear today?', emoji: '👗' },
  { label: 'Roast my outfit choices', emoji: '🔥' },
  { label: 'Wedding outfit help', emoji: '💍' },
  { label: 'Am I giving main character?', emoji: '✨' },
  { label: 'Just vent about fashion', emoji: '💅' },
]

export const REVA_IDLE_BUBBLES = [
  "Need a fit check? 👀",
  "Yap with me bestie 💬",
  "Auntie mode available 💀",
  "Your closet misses me",
  "Tap me — I'm bored",
]

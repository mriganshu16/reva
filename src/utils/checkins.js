const MORNING = [
  (n) => `Good morning ${n}! Reva's already judging everyone's fits today ☀️`,
  (n) => `Rise and slay, ${n}! What's the vibe today?`,
  (n) => `Morning ${n}! Your closet called — it wants attention.`,
]

const AFTERNOON = [
  (n) => `Hey ${n}! Midday check-in — still serving looks?`,
  (n) => `${n}! Quick fit check before the day gets away from you ✨`,
  (n) => `Afternoon ${n}! Reva's here if you need a pep talk or a roast.`,
]

const EVENING = [
  (n) => `Evening ${n}! Planning tomorrow's outfit or today's comeback?`,
  (n) => `Hey ${n}! End of day — rate today's fit honestly.`,
  (n) => `${n}, Reva checking in. Did we serve or survive today?`,
]

const RETURNING = [
  (n) => `Welcome back ${n}! Miss me? Obviously you did 💅`,
  (n) => `${n} is BACK! Reva was getting lonely ngl.`,
  (n) => `Hey ${n}! Ready to make some questionable fashion choices together?`,
]

const SAVE_LOOK = [
  (n) => `Saved for you ${n}! This one's going in the hall of fame 📸`,
  (n) => `${n}, I screenshotted this fit in my brain. Iconic.`,
  (n) => `Look locked ${n}! Future you will thank present you.`,
]

const HIGH_SCORE = [
  (n) => `${n}!! That score though — chef's kiss energy 👑`,
  (n) => `Okay ${n} we WON today. 8+ is not a joke.`,
  (n) => `${n}, Reva is genuinely impressed. Rare.`,
]

function getTimePool() {
  const h = new Date().getHours()
  if (h < 12) return MORNING
  if (h < 17) return AFTERNOON
  return EVENING
}

export function getSessionGreeting(name) {
  const n = name?.trim() || 'bestie'
  const pool = RETURNING
  return pool[Math.floor(Math.random() * pool.length)](n)
}

export function getDailyCheckin(name) {
  const n = name?.trim() || 'bestie'
  const pool = getTimePool()
  return pool[Math.floor(Math.random() * pool.length)](n)
}

export function getSaveLookMessage(name, score) {
  const n = name?.trim() || 'bestie'
  if (score >= 8) {
    return HIGH_SCORE[Math.floor(Math.random() * HIGH_SCORE.length)](n)
  }
  return SAVE_LOOK[Math.floor(Math.random() * SAVE_LOOK.length)](n)
}

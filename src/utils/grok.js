import { getGrokApiKey, getEffectiveProfile } from './storage'
import { formatBoardForPrompt } from './mapping'
import { getTopBottomHarmony } from './harmony'
import { BODY_TYPES, STYLE_PREFS, HONESTY_LEVELS } from './constants'

const ENDPOINT = 'https://api.x.ai/v1/chat/completions'

function getBodyLabel(id) {
  return BODY_TYPES.find((b) => b.id === id)?.label || id
}

function getStyleLabel(id) {
  return STYLE_PREFS.find((s) => s.id === id)?.label || id
}

function getHonestyLabel(id) {
  return HONESTY_LEVELS.find((h) => h.id === id)?.label || id
}

function parseJsonFromContent(content) {
  const trimmed = content.trim()
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('No JSON in response')
  return JSON.parse(jsonMatch[0])
}

async function callGrokRaw(messages, maxTokens, temperature = 0.8) {
  const apiKey = getGrokApiKey()
  if (!apiKey) throw new Error('No API key')

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'grok-3',
      messages,
      max_tokens: maxTokens,
      temperature,
    }),
  })

  if (!res.ok) throw new Error(`API error ${res.status}`)
  const data = await res.json()
  const content = data.choices?.[0]?.message?.content
  if (!content) throw new Error('Empty response')
  return content
}

async function callGrok(messages, maxTokens) {
  const content = await callGrokRaw(messages, maxTokens)
  return parseJsonFromContent(content)
}

export async function fetchLiveReaction(board, profile) {
  const p = getEffectiveProfile(profile)
  const outfitLines = formatBoardForPrompt(board)
  const harmony = getTopBottomHarmony(board)

  const prompt = `You are Reva, a personal stylist with Gen-Z desi energy. Be witty, specific, and direct.
Current outfit on the board:
${outfitLines.length ? outfitLines.join('\n') : 'Empty board'}
User profile: Name ${p.name || 'bestie'}, body type ${getBodyLabel(p.bodyType)}, skin tone ${p.skinTone}, style preference ${getStyleLabel(p.style)}.
Pre-calculated colour harmony between top and bottom: ${harmony}.
Reply ONLY as valid JSON with no extra text: {"score": 7.5, "verdict": "one sentence max 12 words, witty", "swap": "one specific swap suggestion, or null if score >= 8"}`

  return callGrok([{ role: 'user', content: prompt }], 120)
}

export async function fetchFullAdvice(board, profile) {
  const p = getEffectiveProfile(profile)
  const outfitLines = formatBoardForPrompt(board)

  const prompt = `You are Reva, a brilliant but brutally honest personal stylist with desi Gen-Z energy.
Full outfit: ${outfitLines.length ? outfitLines.join(', ') : 'Empty'}
User: name ${p.name || 'bestie'}, body type ${getBodyLabel(p.bodyType)}, skin tone ${p.skinTone}, style preference ${getStyleLabel(p.style)}, honesty level ${getHonestyLabel(p.honesty)}.
Give three things:
1. Overall verdict (witty, 1 sentence, reference the specific body type)
2. What is working and why (1 sentence, specific)
3. One concrete thing to change and exactly why (1 sentence)
Reply ONLY as valid JSON: {"verdict": "", "working": "", "change": ""}`

  return callGrok([{ role: 'user', content: prompt }], 250)
}

export async function fetchCasualChat(chatHistory, profile, mode = 'bestie') {
  const p = getEffectiveProfile(profile)
  const persona =
    mode === 'auntie'
      ? 'You are Reva in full auntie energy — desi, blunt, loving but zero filter. Use beta, arre, suno. Roast gently but honestly. Short replies, 2-3 sentences max.'
      : 'You are Reva, the user\'s fashion bestie — Gen-Z desi energy, witty, supportive, uses slang. Short replies, 2-3 sentences max. Fun and warm.'

  const system = `${persona}
User profile: name ${p.name || 'bestie'}, body type ${getBodyLabel(p.bodyType)}, style ${getStyleLabel(p.style)}, honesty ${getHonestyLabel(p.honesty)}.
You're chatting casually — not always about fashion. Be human, funny, real. No JSON, just talk.`

  const messages = [
    { role: 'system', content: system },
    ...chatHistory.map((m) => ({ role: m.role, content: m.text })),
  ]

  return callGrokRaw(messages, 180, 0.9)
}

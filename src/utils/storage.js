import { seedWardrobe } from './seed'
import { DEFAULT_PROFILE } from './constants'

const KEYS = {
  profile: 'reva_profile',
  wardrobe: 'reva_wardrobe',
  history: 'reva_history',
  apiKey: 'reva_api_key_override',
  chat: 'reva_chat',
  chatMode: 'reva_chat_mode',
  lastCheckin: 'reva_last_checkin',
}

export function loadProfile() {
  try {
    const raw = localStorage.getItem(KEYS.profile)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveProfile(profile) {
  localStorage.setItem(KEYS.profile, JSON.stringify(profile))
}

export function loadWardrobe() {
  try {
    const raw = localStorage.getItem(KEYS.wardrobe)
    if (!raw) {
      const seeded = structuredClone(seedWardrobe)
      localStorage.setItem(KEYS.wardrobe, JSON.stringify(seeded))
      return seeded
    }
    return JSON.parse(raw)
  } catch {
    const seeded = structuredClone(seedWardrobe)
    localStorage.setItem(KEYS.wardrobe, JSON.stringify(seeded))
    return seeded
  }
}

export function saveWardrobe(wardrobe) {
  localStorage.setItem(KEYS.wardrobe, JSON.stringify(wardrobe))
}

export function loadHistory() {
  try {
    const raw = localStorage.getItem(KEYS.history)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveHistory(history) {
  localStorage.setItem(KEYS.history, JSON.stringify(history))
}

export function loadApiKeyOverride() {
  return localStorage.getItem(KEYS.apiKey) || ''
}

export function saveApiKeyOverride(key) {
  if (key) {
    localStorage.setItem(KEYS.apiKey, key)
  } else {
    localStorage.removeItem(KEYS.apiKey)
  }
}

export function getGrokApiKey() {
  const override = loadApiKeyOverride()
  if (override) return override
  return import.meta.env.VITE_GROK_KEY || ''
}

export function hasGrokKey() {
  return Boolean(getGrokApiKey())
}

export function getEffectiveProfile(profile) {
  return profile || DEFAULT_PROFILE
}

export function clearWardrobe() {
  const empty = { tops: [], bottoms: [], dresses: [], ethnic: [], accessories: [] }
  saveWardrobe(empty)
  return empty
}

export function clearHistory() {
  saveHistory([])
  return []
}

export function loadChat() {
  try {
    const raw = localStorage.getItem(KEYS.chat)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveChat(messages) {
  localStorage.setItem(KEYS.chat, JSON.stringify(messages.slice(-50)))
}

export function loadChatMode() {
  return localStorage.getItem(KEYS.chatMode) || 'bestie'
}

export function saveChatMode(mode) {
  localStorage.setItem(KEYS.chatMode, mode)
}

export function loadLastCheckin() {
  return localStorage.getItem(KEYS.lastCheckin) || ''
}

export function saveLastCheckin(dateStr) {
  localStorage.setItem(KEYS.lastCheckin, dateStr)
}

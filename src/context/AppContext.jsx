import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import {
  loadProfile,
  saveProfile,
  loadWardrobe,
  saveWardrobe,
  loadHistory,
  saveHistory,
  loadApiKeyOverride,
  saveApiKeyOverride,
  loadChat,
  loadChatMode,
} from '../utils/storage'

const AppContext = createContext(null)

const emptyBoard = () => ({ top: null, bottom: null, shoes: null, jewellery: null, bag: null })

export function AppProvider({ children }) {
  const [phase, setPhase] = useState('splash')
  const [onboardingStep, setOnboardingStep] = useState(1)
  const [profile, setProfile] = useState(() => loadProfile())
  const [wardrobe, setWardrobe] = useState(() => loadWardrobe())
  const [history, setHistory] = useState(() => loadHistory())
  const [apiKeyOverride, setApiKeyOverride] = useState(() => loadApiKeyOverride())
  const [activeTab, setActiveTab] = useState('style')
  const [board, setBoard] = useState(emptyBoard)
  const [activeSlot, setActiveSlot] = useState('top')
  const [pickerCategory, setPickerCategory] = useState('tops')
  const [chatMessages, setChatMessages] = useState(() => loadChat())
  const [chatMode, setChatMode] = useState(() => loadChatMode())
  const [openChatOnMain, setOpenChatOnMain] = useState(false)

  useEffect(() => {
    if (profile) saveProfile(profile)
  }, [profile])

  useEffect(() => {
    saveWardrobe(wardrobe)
  }, [wardrobe])

  useEffect(() => {
    saveHistory(history)
  }, [history])

  useEffect(() => {
    saveApiKeyOverride(apiKeyOverride)
  }, [apiKeyOverride])

  const updateWardrobe = useCallback((category, updater) => {
    setWardrobe((prev) => ({
      ...prev,
      [category]: typeof updater === 'function' ? updater(prev[category] || []) : updater,
    }))
  }, [])

  const [lastAddedId, setLastAddedId] = useState(null)

  const addWardrobeItem = useCallback((category, item) => {
    updateWardrobe(category, (items) => [...items, item])
    setLastAddedId(item.id)
    setTimeout(() => setLastAddedId(null), 600)
  }, [updateWardrobe])

  const removeWardrobeItem = useCallback((category, id) => {
    updateWardrobe(category, (items) => items.filter((i) => i.id !== id))
    setBoard((prev) => {
      const next = { ...prev }
      for (const slot of Object.keys(next)) {
        if (next[slot]?.id === id) next[slot] = null
      }
      return next
    })
  }, [updateWardrobe])

  const placeOnBoard = useCallback((slot, item, category) => {
    setBoard((prev) => ({
      ...prev,
      [slot]: { ...item, _category: category },
    }))
  }, [])

  const removeFromBoard = useCallback((slot) => {
    setBoard((prev) => ({ ...prev, [slot]: null }))
  }, [])

  const clearBoard = useCallback(() => setBoard(emptyBoard()), [])

  const saveLook = useCallback((name, quote, rating) => {
    const pieces = ['top', 'bottom', 'shoes', 'jewellery', 'bag']
      .filter((s) => board[s])
      .map((s) => ({
        icon: board[s].icon,
        color: board[s].color,
        name: board[s].name,
      }))

    const entry = {
      id: `h${Date.now()}`,
      name: name || `Look ${history.length + 1}`,
      date: new Date().toISOString(),
      rating,
      pieces,
      quote,
    }
    setHistory((prev) => [entry, ...prev])
    return entry
  }, [board, history.length])

  const value = useMemo(
    () => ({
      phase,
      setPhase,
      onboardingStep,
      setOnboardingStep,
      profile,
      setProfile,
      wardrobe,
      setWardrobe,
      updateWardrobe,
      addWardrobeItem,
      removeWardrobeItem,
      history,
      setHistory,
      apiKeyOverride,
      setApiKeyOverride,
      activeTab,
      setActiveTab,
      board,
      setBoard,
      activeSlot,
      setActiveSlot,
      pickerCategory,
      setPickerCategory,
      placeOnBoard,
      removeFromBoard,
      clearBoard,
      saveLook,
      lastAddedId,
      chatMessages,
      setChatMessages,
      chatMode,
      setChatMode,
      openChatOnMain,
      setOpenChatOnMain,
    }),
    [
      phase,
      onboardingStep,
      profile,
      wardrobe,
      updateWardrobe,
      addWardrobeItem,
      removeWardrobeItem,
      history,
      apiKeyOverride,
      activeTab,
      board,
      activeSlot,
      pickerCategory,
      placeOnBoard,
      removeFromBoard,
      clearBoard,
      saveLook,
      lastAddedId,
      chatMessages,
      chatMode,
      openChatOnMain,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

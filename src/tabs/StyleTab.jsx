import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import SlotCard from '../components/SlotCard'
import FabricSwatch from '../components/FabricSwatch'
import TapButton from '../components/TapButton'
import ScoreBadge from '../components/ScoreBadge'
import TypingIndicator from '../components/TypingIndicator'
import BottomSheet from '../components/BottomSheet'
import RevaAvatar from '../components/RevaAvatar'
import Confetti from '../components/Confetti'
import RevaToast from '../components/RevaToast'
import { getSaveLookMessage } from '../utils/checkins'
import { useGrokReaction } from '../hooks/useGrokReaction'
import { SLOTS, PICKER_CATEGORIES, CATEGORY_LABELS, SLOT_LABELS, EMPTY_COPY } from '../utils/constants'
import { getSlotGlow } from '../utils/harmony'
import { categoryToSlot, getBoardItemIds } from '../utils/mapping'
import { computeAutoStyle } from '../utils/autoStyle'
import { fetchFullAdvice } from '../utils/grok'
import { AUTO_STYLE_LOADING } from '../utils/constants'

export default function StyleTab({ onAddPiece }) {
  const {
    board,
    activeSlot,
    setActiveSlot,
    pickerCategory,
    setPickerCategory,
    wardrobe,
    placeOnBoard,
    removeFromBoard,
    profile,
    saveLook,
  } = useApp()

  const [droppedSlots, setDroppedSlots] = useState({})
  const [autoStyling, setAutoStyling] = useState(false)
  const [autoStyleMsg, setAutoStyleMsg] = useState('')
  const [adviceOpen, setAdviceOpen] = useState(false)
  const [adviceLoading, setAdviceLoading] = useState(false)
  const [advice, setAdvice] = useState(null)
  const [confettiKey, setConfettiKey] = useState(0)
  const [toastMsg, setToastMsg] = useState('')
  const [toastVisible, setToastVisible] = useState(false)
  const lastConfettiScore = useRef(0)

  const { loading, displayVerdict, displayScore, displaySwap } = useGrokReaction(board, profile)

  const slottedIds = getBoardItemIds(board)
  const filledCount = SLOTS.filter((s) => board[s]).length

  useEffect(() => {
    if (
      !loading &&
      !autoStyling &&
      displayScore >= 8 &&
      filledCount >= 2 &&
      Math.abs(displayScore - lastConfettiScore.current) > 0.3
    ) {
      lastConfettiScore.current = displayScore
      setConfettiKey((k) => k + 1)
    }
  }, [displayScore, loading, autoStyling, filledCount])

  const handleSlotTap = (slot) => setActiveSlot(slot)

  const handleSlotRemove = (slot) => {
    removeFromBoard(slot)
  }

  const handlePickItem = (category, item) => {
    const slot = categoryToSlot(category, item, activeSlot)
    placeOnBoard(slot, item, category)
    setDroppedSlots((prev) => ({ ...prev, [slot]: Date.now() }))
    setActiveSlot(slot)
  }

  const handleAutoStyle = async () => {
    setAutoStyling(true)
    setAutoStyleMsg(AUTO_STYLE_LOADING)
    const result = computeAutoStyle(wardrobe)
    const slotKeys = SLOTS.filter((s) => result[s])

    for (let i = 0; i < slotKeys.length; i++) {
      await new Promise((r) => setTimeout(r, 150))
      const slot = slotKeys[i]
      const item = result[slot]
      let category = 'tops'
      if (slot === 'bottom') category = 'bottoms'
      else if (slot === 'top') {
        if (wardrobe.dresses?.some((d) => d.id === item.id)) category = 'dresses'
        else if (wardrobe.ethnic?.some((e) => e.id === item.id)) category = 'ethnic'
        else category = 'tops'
      } else category = 'accessories'
      placeOnBoard(slot, item, category)
      setDroppedSlots((prev) => ({ ...prev, [slot]: Date.now() }))
    }

    setAutoStyling(false)
    setAutoStyleMsg('')
  }

  const handleSaveLook = () => {
    if (filledCount === 0) return
    const lookName = `Look — ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`
    saveLook(lookName, displayVerdict, displayScore)
    setToastMsg(getSaveLookMessage(profile?.name, displayScore))
    setToastVisible(true)
    if (displayScore >= 8) setConfettiKey((k) => k + 1)
    setTimeout(() => setToastVisible(false), 4500)
  }

  const handleFullAdvice = async () => {
    setAdviceOpen(true)
    setAdviceLoading(true)
    setAdvice(null)
    try {
      const result = await fetchFullAdvice(board, profile)
      setAdvice(result)
    } catch {
      setAdvice({
        verdict: "Reva's brain is buffering — but your outfit still slaps.",
        working: 'The colour combo is holding its own without full AI backup.',
        change: 'Try swapping one piece for a neutral — instant upgrade.',
      })
    } finally {
      setAdviceLoading(false)
    }
  }

  const pickerItems = wardrobe[pickerCategory] || []

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <Confetti trigger={confettiKey} />
      <RevaToast message={toastMsg} visible={toastVisible} onDismiss={() => setToastVisible(false)} />
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {/* Outfit Canvas */}
        <section className="mt-4 rounded-[20px] border-[1.5px] border-[#2E2640] bg-[#16121C] p-4">
          <h3 className="font-syne text-sm text-[#F5EEF8]">Outfit board</h3>
          {filledCount === 0 && (
            <p className="mt-1 text-[11px] text-[#7A6E8A]">{EMPTY_COPY.board}</p>
          )}
          <div className="mt-3 flex justify-between gap-1">
            <AnimatePresence>
              {SLOTS.map((slot) => (
                <SlotCard
                  key={`${slot}-${board[slot]?.id || 'empty'}-${droppedSlots[slot] || ''}`}
                  slotKey={slot}
                  item={board[slot]}
                  isActive={activeSlot === slot}
                  glow={getSlotGlow(board, slot, SLOTS)}
                  onTap={() => handleSlotTap(slot)}
                  onRemove={() => handleSlotRemove(slot)}
                  justDropped={droppedSlots[slot]}
                />
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* Reva's Live Reaction */}
        <section className="mt-4 rounded-[20px] border-[1.5px] border-[#2E2640] bg-[#16121C] p-4">
          <div className="flex items-start gap-3">
            <RevaAvatar
              size="sm"
              mood={loading || autoStyling ? 'thinking' : displayScore >= 8 ? 'happy' : displayScore < 6 ? 'sassy' : 'happy'}
              floating
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm leading-snug text-[#F5EEF8]">
                  {autoStyleMsg || (loading ? displayVerdict : displayVerdict)}
                </p>
                {filledCount > 0 && <ScoreBadge score={displayScore} />}
              </div>
              {(loading || autoStyling) && (
                <div className="mt-2">
                  <TypingIndicator />
                </div>
              )}
              {!loading && displaySwap && displayScore < 8 && (
                <p className="mt-1.5 text-xs text-[#7A6E8A]">{displaySwap}</p>
              )}
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <TapButton
              onClick={handleAutoStyle}
              disabled={autoStyling}
              className="flex-1 rounded-[14px] border-[1.5px] border-[#2E2640] bg-[#1F1A28] py-2.5 text-xs font-medium text-[#F5EEF8]"
            >
              ✨ Auto-style me
            </TapButton>
            <TapButton
              onClick={handleSaveLook}
              className="flex-1 rounded-[14px] border-[1.5px] border-[#2E2640] bg-[#1F1A28] py-2.5 text-xs font-medium text-[#F5EEF8]"
            >
              💾 Save look
            </TapButton>
            <TapButton
              onClick={handleFullAdvice}
              className="flex-1 rounded-[14px] border-[1.5px] border-[#C9A8F5]/40 bg-[#C9A8F5]/10 py-2.5 text-xs font-medium text-[#C9A8F5]"
            >
              🔮 Full advice
            </TapButton>
          </div>
        </section>

        {/* Wardrobe Picker */}
        <section className="mt-4">
          <p className="text-xs text-[#7A6E8A]">
            Pick for: <span className="text-[#C9A8F5]">{SLOT_LABELS[activeSlot]}</span>
          </p>
          <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
            {PICKER_CATEGORIES.map((cat) => (
              <TapButton
                key={cat}
                onClick={() => setPickerCategory(cat)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium ${
                  pickerCategory === cat
                    ? 'bg-[#C9A8F5]/15 text-[#C9A8F5] border border-[#C9A8F5]/40'
                    : 'bg-[#1F1A28] text-[#7A6E8A] border border-[#2E2640]'
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </TapButton>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-4 gap-2">
            {pickerItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04, type: 'spring', stiffness: 400, damping: 20 }}
              >
                <FabricSwatch
                  item={item}
                  category={pickerCategory}
                  size="picker"
                  slotted={slottedIds.includes(item.id)}
                  onClick={() => handlePickItem(pickerCategory, item)}
                  showLabels={false}
                  hoverLift
                />
              </motion.div>
            ))}
            <TapButton
              onClick={() => onAddPiece(pickerCategory)}
              className="flex h-[72px] flex-col items-center justify-center rounded-[12px] border-[1.5px] border-dashed border-[#2E2640] bg-[#16121C] text-[#7A6E8A]"
            >
              <span className="text-lg">+</span>
              <span className="text-[9px]">Add piece</span>
            </TapButton>
          </div>
        </section>
      </div>

      <BottomSheet open={adviceOpen} onClose={() => setAdviceOpen(false)} title="🔮 Full advice">
        {adviceLoading ? (
          <div className="flex flex-col items-center py-8">
            <TypingIndicator />
            <p className="mt-3 text-sm text-[#7A6E8A]">Reva is going full auntie mode...</p>
          </div>
        ) : advice ? (
          <div className="space-y-4">
            {[
              { label: 'Verdict', text: advice.verdict },
              { label: "What's working", text: advice.working },
              { label: 'Change this', text: advice.change },
            ].map((section, i) => (
              <motion.div
                key={section.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-[10px] font-medium uppercase tracking-wide text-[#C9A8F5]">
                  {section.label}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#F5EEF8]">{section.text}</p>
              </motion.div>
            ))}
          </div>
        ) : null}
      </BottomSheet>
    </div>
  )
}

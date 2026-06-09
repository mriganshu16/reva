import { useState } from 'react'
import { motion } from 'framer-motion'
import FabricSwatch from '../components/FabricSwatch'
import EmptyStateIllustration from '../components/EmptyStateIllustration'
import TapButton from '../components/TapButton'
import AddItemSheet from './AddItemSheet'
import { useApp } from '../context/AppContext'
import { useLongPress } from '../hooks/useLongPress'
import { WARDROBE_CATEGORIES, CATEGORY_LABELS, EMPTY_COPY } from '../utils/constants'

function WardrobeItem({ item, category, onDelete, isNew }) {
  const [deleting, setDeleting] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [shaking, setShaking] = useState(false)

  const openConfirm = () => {
    setShaking(true)
    setTimeout(() => {
      setShaking(false)
      setConfirming(true)
    }, 300)
  }

  const handleDelete = () => {
    setDeleting(true)
    setTimeout(() => onDelete(category, item.id), 500)
  }

  const pressHandlers = useLongPress(openConfirm)

  return (
    <div className="relative">
      <motion.div
        {...pressHandlers}
        animate={shaking ? { x: [0, -4, 4, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.35 }}
      >
        <FabricSwatch
          item={item}
          category={category}
          size="wardrobe"
          showLabels
          deleting={deleting}
          animateIn={isNew}
          hoverLift
        />
      </motion.div>

      <TapButton
        onClick={(e) => {
          e?.stopPropagation?.()
          openConfirm()
        }}
        className="absolute top-1.5 right-1.5 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-xs text-[#FF6B6B] backdrop-blur-sm"
        aria-label="Delete piece"
      >
        🗑️
      </TapButton>

      {confirming && !deleting && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-[14px] bg-black/75 p-2"
        >
          <p className="text-center text-[10px] text-[#F5EEF8]">Remove &ldquo;{item.name}&rdquo;?</p>
          <div className="mt-2 flex gap-2">
            <TapButton
              onClick={handleDelete}
              className="rounded-full bg-[#FF6B6B] px-3 py-1 text-[10px] text-white"
            >
              Delete
            </TapButton>
            <TapButton
              onClick={() => setConfirming(false)}
              className="rounded-full border border-[#2E2640] px-3 py-1 text-[10px] text-[#7A6E8A]"
            >
              Keep
            </TapButton>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default function WardrobeTab() {
  const { wardrobe, removeWardrobeItem, lastAddedId } = useApp()
  const [category, setCategory] = useState('tops')
  const [addOpen, setAddOpen] = useState(false)

  const items = wardrobe[category] || []

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="shrink-0 px-4 pt-4">
        <h2 className="font-syne text-xl text-[#F5EEF8]">Wardrobe 👗</h2>
        <p className="mt-0.5 text-[10px] text-[#7A6E8A]">Tap 🗑️ or long-press to delete a piece</p>
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
          {WARDROBE_CATEGORIES.map((cat) => (
            <TapButton
              key={cat}
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium ${
                category === cat
                  ? 'bg-[#C9A8F5]/15 text-[#C9A8F5] border border-[#C9A8F5]/40'
                  : 'bg-[#1F1A28] text-[#7A6E8A] border border-[#2E2640]'
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </TapButton>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-10 text-center"
          >
            <EmptyStateIllustration category={category} />
            <p className="mt-4 max-w-[260px] text-sm leading-relaxed text-[#7A6E8A]">
              {EMPTY_COPY[category]}
            </p>
            <TapButton
              onClick={() => setAddOpen(true)}
              className="mt-5 rounded-[20px] border-[1.5px] border-[#C9A8F5] bg-[#C9A8F5]/10 px-6 py-2.5 text-sm text-[#C9A8F5]"
            >
              Add your first piece +
            </TapButton>
          </motion.div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
              >
                <WardrobeItem
                  item={item}
                  category={category}
                  onDelete={removeWardrobeItem}
                  isNew={item.id === lastAddedId}
                />
              </motion.div>
            ))}
            <TapButton
              onClick={() => setAddOpen(true)}
              className="flex aspect-square flex-col items-center justify-center rounded-[14px] border-[1.5px] border-dashed border-[#2E2640] bg-[#16121C] text-[#7A6E8A]"
            >
              <span className="text-2xl">+</span>
              <span className="mt-1 text-[10px]">Add piece</span>
            </TapButton>
          </div>
        )}
      </div>

      <AddItemSheet open={addOpen} onClose={() => setAddOpen(false)} category={category} />
    </div>
  )
}

import { SLOTS } from './constants'

export function categoryToSlot(category, item, activeSlot) {
  if (activeSlot) {
    const slotCategory = slotToCategory(activeSlot)
    if (slotCategory === category || isCompatible(category, activeSlot, item)) {
      return activeSlot
    }
  }

  if (['tops', 'dresses', 'ethnic'].includes(category)) return 'top'
  if (category === 'bottoms') return 'bottom'
  if (category === 'accessories') {
    if (item?.type === 'shoes') return 'shoes'
    if (item?.type === 'jewellery') return 'jewellery'
    if (item?.type === 'bag') return 'bag'
    return 'jewellery'
  }
  return 'top'
}

function slotToCategory(slot) {
  const map = {
    top: ['tops', 'dresses', 'ethnic'],
    bottom: ['bottoms'],
    shoes: ['accessories'],
    jewellery: ['accessories'],
    bag: ['accessories'],
  }
  return map[slot]
}

function isCompatible(category, slot, item) {
  if (slot === 'top' && ['tops', 'dresses', 'ethnic'].includes(category)) return true
  if (slot === 'bottom' && category === 'bottoms') return true
  if (slot === 'shoes' && category === 'accessories' && item?.type === 'shoes') return true
  if (slot === 'jewellery' && category === 'accessories' && item?.type === 'jewellery') return true
  if (slot === 'bag' && category === 'accessories' && item?.type === 'bag') return true
  return false
}

export function getBoardItemIds(board) {
  return SLOTS.map((s) => board[s]?.id).filter(Boolean)
}

export function formatBoardForPrompt(board) {
  const labels = { top: 'Top', bottom: 'Bottom', shoes: 'Shoes', jewellery: 'Jewellery', bag: 'Bag' }
  return SLOTS.filter((s) => board[s])
    .map((s) => {
      const item = board[s]
      return `${labels[s]}: ${item.name} (${item.colorName}, ${item.fabric || item.cut || 'N/A'})`
    })
}

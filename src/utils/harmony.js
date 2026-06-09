// Returns 'great' | 'ok' | 'clash'
export function getHarmony(color1hex, color2hex) {
  if (!color1hex || !color2hex) return 'ok'

  const neutrals = ['#FFFFFF', '#F5F0E8', '#D4B896', '#888888', '#1A1818', '#F5D5A8']
  if (
    neutrals.some((n) => color1hex.toUpperCase().startsWith(n.slice(0, 4))) ||
    neutrals.some((n) => color2hex.toUpperCase().startsWith(n.slice(0, 4)))
  )
    return 'great'

  const greatPairs = [
    ['#1A3A6B', '#E8B84B'],
    ['#1A3A6B', '#F5F0E8'],
    ['#2E6DA4', '#F5F0E8'],
    ['#8B3A3A', '#E8B84B'],
    ['#8B3A3A', '#D4B896'],
    ['#E8A020', '#1A3A6B'],
    ['#E8A020', '#1A1818'],
    ['#E8A020', '#2C5F3A'],
    ['#C4A8D8', '#1A1818'],
    ['#2C5F3A', '#E8B84B'],
  ]
  for (const [a, b] of greatPairs) {
    if (
      (color1hex.toUpperCase().startsWith(a.slice(0, 5)) &&
        color2hex.toUpperCase().startsWith(b.slice(0, 5))) ||
      (color1hex.toUpperCase().startsWith(b.slice(0, 5)) &&
        color2hex.toUpperCase().startsWith(a.slice(0, 5)))
    )
      return 'great'
  }

  const clashPairs = [
    ['#CC5555', '#E8A020'],
    ['#E8A020', '#8B3A3A'],
    ['#CC5555', '#8B3A3A'],
    ['#2E6DA4', '#2C5F3A'],
    ['#C4A8D8', '#E8A020'],
  ]
  for (const [a, b] of clashPairs) {
    if (
      (color1hex.toUpperCase().startsWith(a.slice(0, 5)) &&
        color2hex.toUpperCase().startsWith(b.slice(0, 5))) ||
      (color1hex.toUpperCase().startsWith(b.slice(0, 5)) &&
        color2hex.toUpperCase().startsWith(a.slice(0, 5)))
    )
      return 'clash'
  }

  return 'ok'
}

export function getSlotGlow(board, slotKey, slotOrder) {
  const idx = slotOrder.indexOf(slotKey)
  const item = board[slotKey]
  if (!item?.color) return null

  const neighbors = [slotOrder[idx - 1], slotOrder[idx + 1]].filter(Boolean)
  let hasClash = false
  let hasGreat = false

  for (const neighborKey of neighbors) {
    const neighbor = board[neighborKey]
    if (!neighbor?.color) continue
    const harmony = getHarmony(item.color, neighbor.color)
    if (harmony === 'clash') hasClash = true
    if (harmony === 'great') hasGreat = true
  }

  if (hasClash) return 'clash'
  if (hasGreat) return 'great'
  return null
}

export function getTopBottomHarmony(board) {
  const top = board.top?.color
  const bottom = board.bottom?.color
  if (!top || !bottom) return 'ok'
  return getHarmony(top, bottom)
}

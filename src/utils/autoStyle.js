import { getHarmony } from './harmony'

function scoreItemAgainstBoard(item, board) {
  if (!item?.color) return 0
  let score = 0
  const colors = Object.values(board)
    .filter(Boolean)
    .map((i) => i.color)
    .filter(Boolean)

  for (const c of colors) {
    const h = getHarmony(item.color, c)
    if (h === 'great') score += 3
    else if (h === 'ok') score += 1
    else score -= 2
  }
  return score
}

function pickBest(items, board) {
  if (!items?.length) return null
  let best = items[0]
  let bestScore = -Infinity
  for (const item of items) {
    const s = scoreItemAgainstBoard(item, board)
    if (s > bestScore) {
      bestScore = s
      best = item
    }
  }
  return best
}

export function computeAutoStyle(wardrobe) {
  const board = { top: null, bottom: null, shoes: null, jewellery: null, bag: null }

  const topCandidates = [
    ...(wardrobe.tops || []),
    ...(wardrobe.dresses || []),
    ...(wardrobe.ethnic || []),
  ]
  board.top = pickBest(topCandidates, board)

  board.bottom = pickBest(wardrobe.bottoms || [], board)

  const shoes = (wardrobe.accessories || []).filter((a) => a.type === 'shoes')
  board.shoes = pickBest(shoes, board)

  const jewellery = (wardrobe.accessories || []).filter((a) => a.type === 'jewellery')
  board.jewellery = pickBest(jewellery, board)

  const bags = (wardrobe.accessories || []).filter((a) => a.type === 'bag')
  board.bag = pickBest(bags, board)

  return board
}

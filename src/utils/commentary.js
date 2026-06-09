import { getTopBottomHarmony } from './harmony'

const GREAT_LINES = [
  'Chef\'s kiss — those colours are actually vibing.',
  'Okay wait, this combo is lowkey fire.',
  'Colour harmony? Nailed it. No notes.',
  'This palette said "main character" and meant it.',
]

const OK_LINES = [
  'Decent enough — not iconic, not tragic.',
  'It works. Could be bolder though, no?',
  'Safe territory. Reva sees potential here.',
  'Middle of the road — spice it up maybe?',
]

const CLASH_LINES = [
  'Yikes — those colours are fighting each other.',
  'Colour clash alert. Someone\'s gotta go.',
  'This combo is giving chaos energy, babe.',
  'Hard no on this palette pairing, sorry.',
]

const EMPTY_LINES = [
  "Tap a slot. Pick something. I'll tell you if it's a mistake.",
  'Empty board? Bold. Add pieces so I can judge.',
  'Start building — I\'m ready to roast or hype.',
]

export function getInstantCommentary(board, filledCount) {
  if (filledCount === 0) {
    return { score: 0, verdict: EMPTY_LINES[Math.floor(Math.random() * EMPTY_LINES.length)], swap: null }
  }

  const harmony = getTopBottomHarmony(board)
  let verdict
  let score

  if (harmony === 'great') {
    verdict = GREAT_LINES[Math.floor(Math.random() * GREAT_LINES.length)]
    score = 8.5
  } else if (harmony === 'clash') {
    verdict = CLASH_LINES[Math.floor(Math.random() * CLASH_LINES.length)]
    score = 4.5
  } else {
    verdict = OK_LINES[Math.floor(Math.random() * OK_LINES.length)]
    score = 6.5
  }

  if (filledCount < 2) {
    score = Math.min(score, 5)
    verdict = 'Add more pieces — I need context to judge properly.'
  }

  return { score, verdict, swap: score < 8 ? 'Try swapping the bottom for a neutral tone.' : null }
}

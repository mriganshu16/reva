import CountUpScore from './CountUpScore'

export default function ScoreBadge({ score, variant = 'default' }) {
  if (variant === 'gold') {
    return (
      <span className="inline-flex items-center rounded-full bg-[#E8B84B]/20 px-2.5 py-0.5 text-xs font-medium text-[#E8B84B]">
        <CountUpScore value={score} />
      </span>
    )
  }

  let colors = 'bg-[#FF6B6B]/20 text-[#FF6B6B]'
  if (score >= 8) colors = 'bg-[#4ECDC4]/20 text-[#4ECDC4]'
  else if (score >= 6) colors = 'bg-[#E8B84B]/20 text-[#E8B84B]'

  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-medium ${colors}`}>
      <CountUpScore value={score} />
    </span>
  )
}

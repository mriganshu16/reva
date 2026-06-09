import { useState, useEffect, useRef } from 'react'
import { fetchLiveReaction } from '../utils/grok'
import { getInstantCommentary } from '../utils/commentary'
import { LOADING_MESSAGES } from '../utils/constants'
import { SLOTS } from '../utils/constants'

export function useGrokReaction(board, profile, debounceMs = 800) {
  const [reaction, setReaction] = useState({ score: 0, verdict: '', swap: null })
  const [loading, setLoading] = useState(false)
  const [loadingMsg, setLoadingMsg] = useState('')
  const timerRef = useRef(null)
  const abortRef = useRef(0)

  const filledCount = SLOTS.filter((s) => board[s]).length

  useEffect(() => {
    const instant = getInstantCommentary(board, filledCount)
    setReaction(instant)

    if (timerRef.current) clearTimeout(timerRef.current)

    timerRef.current = setTimeout(async () => {
      const requestId = ++abortRef.current
      setLoading(true)
      setLoadingMsg(LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)])

      try {
        const result = await fetchLiveReaction(board, profile)
        if (requestId !== abortRef.current) return
        setReaction({
          score: Number(result.score) || instant.score,
          verdict: result.verdict || instant.verdict,
          swap: result.swap ?? null,
        })
      } catch {
        if (requestId !== abortRef.current) return
        setReaction(getInstantCommentary(board, filledCount))
      } finally {
        if (requestId === abortRef.current) setLoading(false)
      }
    }, debounceMs)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [JSON.stringify(board), profile, filledCount, debounceMs])

  const instantWhileLoading = loading ? getInstantCommentary(board, filledCount) : null

  return {
    reaction,
    loading,
    loadingMsg,
    displayVerdict: loading && instantWhileLoading ? instantWhileLoading.verdict : reaction.verdict,
    displayScore: loading && instantWhileLoading ? instantWhileLoading.score : reaction.score,
    displaySwap: reaction.swap,
  }
}

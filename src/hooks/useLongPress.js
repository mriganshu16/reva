import { useRef, useCallback } from 'react'

export function useLongPress(onLongPress, { delay = 500, onClick } = {}) {
  const timerRef = useRef(null)
  const isLongPress = useRef(false)

  const start = useCallback(() => {
    isLongPress.current = false
    timerRef.current = setTimeout(() => {
      isLongPress.current = true
      onLongPress()
    }, delay)
  }, [onLongPress, delay])

  const clear = useCallback(
    (e) => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (!isLongPress.current && onClick) onClick(e)
    },
    [onClick],
  )

  const cancel = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [])

  return {
    onMouseDown: start,
    onMouseUp: clear,
    onMouseLeave: cancel,
    onTouchStart: start,
    onTouchEnd: clear,
    onTouchCancel: cancel,
  }
}

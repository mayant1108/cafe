import { useEffect, useRef } from 'react'

export default function CountUpShim({ end = 0, duration = 2.2, separator = ',' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const start = 0
    const range = end - start
    const startTime = performance.now()

    let rafId
    function tick(now) {
      const elapsed = Math.min((now - startTime) / (duration * 1000), 1)
      const value = Math.round(start + range * elapsed)
      ref.current.textContent = value.toLocaleString()
      if (elapsed < 1) rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [end, duration])

  return <span ref={ref}>{end.toLocaleString()}</span>
}

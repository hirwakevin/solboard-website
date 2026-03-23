import { useState, useEffect, useRef } from 'react'
import { useInView } from '@/hooks/useInView'

function Counter({ value, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView()
  const started = useRef(false)
  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const start = Date.now()
    const tick = () => {
      const p = Math.min((Date.now() - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * value))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView])
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

export default function StatCounter({ value, suffix, label }) {
  return (
    <div>
      <p className="font-display leading-none mb-1" style={{ fontSize: 'clamp(32px,4vw,52px)', color: 'var(--accent-text)' }}>
        <Counter value={value} suffix={suffix} />
      </p>
      <p className="text-xs font-medium tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>{label}</p>
    </div>
  )
}

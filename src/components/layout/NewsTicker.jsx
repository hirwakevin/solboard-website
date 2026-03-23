import { TICKER_ITEMS } from '@/data'

export default function NewsTicker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div className="overflow-hidden whitespace-nowrap py-2 text-[11px] font-semibold tracking-widest uppercase"
      style={{ background: 'var(--ticker-bg)', color: 'var(--ticker-text)' }}>
      <div className="flex animate-ticker" style={{ width: 'max-content' }}>
        {items.map((item, i) => (
          <span key={i} className="mx-10 opacity-70">{item}</span>
        ))}
      </div>
    </div>
  )
}

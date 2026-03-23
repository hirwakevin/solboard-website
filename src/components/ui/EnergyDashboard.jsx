import { useInView } from '@/hooks/useInView'

const HOURS = Array.from({ length: 24 }, (_, i) => ({
  active: i < 15,
  h: (i * 4 + Math.sin(i * 0.6) * 18 + 10),
}))

export default function EnergyDashboard() {
  const [ref, inView] = useInView()

  return (
    <div ref={ref} className="card p-6 rounded-xl relative"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      {/* Live */}
      <div className="absolute top-5 right-5 flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-xs font-semibold text-green-600 dark:text-green-400">LIVE</span>
      </div>

      <p className="eyebrow mb-1" style={{ fontSize: 11 }}>Solar Harvest Today</p>
      <p className="font-display leading-none mb-1" style={{ fontSize: 52, color: 'var(--accent-text)' }}>42.8 kWh</p>
      <p className="text-xs mb-5" style={{ color: 'var(--text-faint)' }}>↑ 12% vs yesterday</p>

      {/* Battery */}
      <div className="mb-5">
        <div className="flex justify-between text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>
          <span>Battery Reserve</span>
          <span style={{ color: 'var(--accent-text)' }}>94%</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
          <div className="h-full rounded-full transition-all duration-[2s] ease-out"
            style={{ width: inView ? '94%' : '0%', background: 'var(--accent)' }} />
        </div>
      </div>

      {/* Hourly bars */}
      <div className="flex items-end gap-0.5 h-14 mb-2">
        {HOURS.map((h, i) => (
          <div key={i} className="flex-1 rounded-[2px] transition-all duration-500"
            style={{
              background: h.active ? 'var(--accent)' : 'var(--border)',
              height: inView ? `${Math.max(8, (h.h / 60) * 100)}%` : '6px',
              transitionDelay: `${i * 25}ms`,
              opacity: h.active ? 1 : 0.4,
            }} />
        ))}
      </div>
      <p className="text-xs" style={{ color: 'var(--text-faint)' }}>Energy output — last 24 hrs</p>

      {/* Status */}
      <div className="mt-5 pt-5 grid grid-cols-3 gap-4" style={{ borderTop: '1px solid var(--border)' }}>
        {[['Screen', 'LIVE'], ['Uptime', '99.97%'], ['Signal', 'LTE']].map(([label, val]) => (
          <div key={label}>
            <p className="text-xs mb-1" style={{ color: 'var(--text-faint)' }}>{label}</p>
            <p className="text-sm font-semibold" style={{ color: 'var(--accent-text)' }}>{val}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

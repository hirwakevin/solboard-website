import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  const { name, size, nits, resolution, battery, solar, uptime, best, color, tag, desc } = product
  const specs = [
    ['Size', size], ['Brightness', `${nits} nits`], ['Resolution', resolution],
    ['Battery', battery], ['Solar Array', solar], ['Uptime', uptime],
  ]
  return (
    <div className="card card-hover flex flex-col h-full overflow-hidden" style={{ borderRadius: 14 }}>
      <div className="h-1 w-full" style={{ background: color }} />
      <div className="p-7 flex-1">
        {tag && (
          <span className="text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full inline-block mb-5"
            style={{ background: `${color}18`, color, border: `1px solid ${color}40` }}>
            {tag}
          </span>
        )}
        <h3 className="font-display text-2xl tracking-widest mb-3" style={{ color: 'var(--text)' }}>{name}</h3>
        <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>{desc}</p>

        <div className="grid grid-cols-2 gap-2 mb-5">
          {specs.map(([label, val]) => (
            <div key={label} className="rounded-lg p-3" style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <p className="text-[10px] font-semibold tracking-wider uppercase mb-0.5" style={{ color: 'var(--text-faint)' }}>{label}</p>
              <p className="text-xs font-medium" style={{ color: 'var(--text)' }}>{val}</p>
            </div>
          ))}
        </div>

        <div className="rounded-lg p-3" style={{ background: 'var(--accent-dim)', border: '1px solid var(--accent)' }}>
          <p className="text-[10px] font-semibold tracking-wider uppercase mb-0.5" style={{ color: 'var(--accent-text)', opacity: 0.7 }}>Best for</p>
          <p className="text-xs font-medium" style={{ color: 'var(--accent-text)' }}>{best}</p>
        </div>
      </div>
      <div className="p-6 pt-0">
        <Link to="/contact">
          <button className="btn-primary w-full justify-center" style={{ background: color }}>
            Enquire →
          </button>
        </Link>
      </div>
    </div>
  )
}

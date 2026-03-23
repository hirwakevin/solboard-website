export default function BillboardMockup({ headline = 'YOUR BRAND.\nBRIGHTER.', sub = 'Zero carbon. Maximum impact.', size = 'lg' }) {
  const cfg = { sm: { w: 240, p: 16, pole: 80 }, md: { w: 310, p: 20, pole: 120 }, lg: { w: 400, p: 26, pole: 160 } }
  const { w, p, pole } = cfg[size]

  return (
    <div className="flex flex-col items-center" style={{ width: w }}>
      {/* Solar panels */}
      <div className="grid gap-1 p-2 w-full rounded-t-lg"
        style={{ gridTemplateColumns: 'repeat(4, 1fr)', background: '#1a2440', border: '1px solid rgba(74,222,128,0.2)', borderBottom: 'none' }}>
        {[...Array(8)].map((_, i) => (
          <div key={i} className="rounded animate-shimmer"
            style={{ height: 14, background: 'linear-gradient(135deg,#1e3a5f,#0f2040)', border: '1px solid rgba(74,222,128,0.12)', animationDelay: `${i * 0.3}s` }} />
        ))}
      </div>

      {/* Screen */}
      <div className="w-full relative overflow-hidden scanline"
        style={{ background: '#050814', padding: p, border: '1px solid rgba(74,222,128,0.15)', boxShadow: '0 0 40px rgba(74,222,128,0.08)' }}>
        <div className="relative z-10">
          <p className="font-mono mb-2" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--accent)' }}>
            ☀ SOLAR POWERED
          </p>
          <h3 className="font-display text-white leading-none mb-2 whitespace-pre-line" style={{ fontSize: p + 10 }}>
            {headline}
          </h3>
          <p className="font-mono leading-relaxed" style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>{sub}</p>
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="font-mono text-green-400" style={{ fontSize: 8, letterSpacing: '0.12em' }}>LIVE</span>
        </div>
      </div>

      {/* Pole */}
      <div className="mx-auto rounded-b-sm"
        style={{ width: 8, height: pole, background: 'linear-gradient(90deg, #374151, #4b5563, #374151)' }} />
    </div>
  )
}

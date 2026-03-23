import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, CheckCircle, XCircle } from 'lucide-react'
import PageWrapper from '@/components/utils/PageWrapper'
import AnimatedSection from '@/components/utils/AnimatedSection'
import BillboardMockup from '@/components/ui/BillboardMockup'
import { LOCATIONS } from '@/data'

export default function Locations() {
  const [active, setActive] = useState(LOCATIONS[0])

  return (
    <PageWrapper>
      <section className="pt-44 pb-20 px-6 lg:px-12" style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <span className="eyebrow">Prime Locations</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(48px,7vw,88px)' }}>
              Where your<br /><span style={{ color: 'var(--text-faint)' }}>message lands.</span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed max-w-lg" style={{ color: 'var(--text-muted)' }}>
              Every Solboard site is chosen for maximum impressions, ideal solar exposure, and structural feasibility.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[300px_1fr] gap-8">
          {/* Sidebar */}
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--text-faint)' }}>Select a site</p>
            {LOCATIONS.map(loc => (
              <button key={loc.id} onClick={() => setActive(loc)}
                className="text-left p-4 rounded-xl border transition-all duration-200"
                style={{
                  background: active.id === loc.id ? 'var(--accent-dim)' : 'var(--bg-card)',
                  border: `1px solid ${active.id === loc.id ? 'var(--accent)' : 'var(--border)'}`,
                }}>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{loc.name}</span>
                  {loc.available
                    ? <CheckCircle size={13} className="text-green-500 mt-0.5 flex-shrink-0"/>
                    : <XCircle size={13} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--text-faint)' }}/>}
                </div>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{loc.impressions} impressions/mo</p>
              </button>
            ))}
          </div>

          {/* Detail */}
          <AnimatedSection key={active.id}>
            <div className="card p-8 lg:p-10 grid md:grid-cols-2 gap-10 items-start" style={{ borderRadius: 16 }}>
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="tag">{active.type}</span>
                  {active.available
                    ? <span className="tag" style={{ background: 'rgba(34,197,94,0.1)', color: '#15803d', border: '1px solid rgba(34,197,94,0.3)' }}>Available</span>
                    : <span className="tag" style={{ background: 'var(--bg-subtle)', color: 'var(--text-faint)', border: '1px solid var(--border)' }}>Booked</span>
                  }
                </div>
                <h2 className="font-display text-3xl tracking-widest mb-2" style={{ color: 'var(--text)' }}>{active.name}</h2>
                <div className="flex items-center gap-1.5 text-xs mb-5" style={{ color: 'var(--text-muted)' }}>
                  <MapPin size={12}/>{active.city}, {active.country}
                </div>
                <p className="text-sm leading-relaxed mb-7" style={{ color: 'var(--text-muted)' }}>{active.desc}</p>

                <div className="grid grid-cols-2 gap-3 mb-7">
                  {[
                    ['Monthly Impressions', active.impressions],
                    ['Location Type', active.type],
                    ['City', active.city],
                    ['Status', active.available ? 'Available' : 'Booked'],
                  ].map(([label, val]) => (
                    <div key={label} className="p-3 rounded-lg" style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                      <p className="text-[10px] font-semibold tracking-wider uppercase mb-0.5" style={{ color: 'var(--text-faint)' }}>{label}</p>
                      <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>{val}</p>
                    </div>
                  ))}
                </div>

                {active.available
                  ? <Link to="/contact"><button className="btn-primary">Enquire About This Site →</button></Link>
                  : <Link to="/contact"><button className="btn-outline">Join Waitlist</button></Link>}
              </div>

              <div className="flex justify-center">
                <BillboardMockup size="md" headline={active.name.toUpperCase()} sub={`${active.impressions} monthly impressions`}/>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageWrapper>
  )
}

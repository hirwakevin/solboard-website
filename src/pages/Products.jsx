import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageWrapper from '@/components/utils/PageWrapper'
import AnimatedSection from '@/components/utils/AnimatedSection'
import ProductCard from '@/components/ui/ProductCard'
import FAQAccordion from '@/components/ui/FAQAccordion'
import { PRODUCTS, FAQS, COMPONENTS } from '@/data'

const TABS = [
  { id: 'displays', label: 'LED Displays', icon: '🖥', desc: 'Outdoor-grade LED panels built for 24/7 visibility in any condition.' },
  { id: 'solarPanels', label: 'Solar Panels', icon: '☀', desc: 'High-efficiency monocrystalline and bifacial panels, engineered for African climates.' },
  { id: 'batteries', label: 'Battery Systems', icon: '⚡', desc: 'LiFePO₄ battery banks that keep every billboard running through nights and overcast days.' },
]

const DISPLAY_SPECS = ['size', 'resolution', 'brightness', 'refresh', 'lifespan', 'protection', 'viewing']
const DISPLAY_LABELS = ['Screen Size', 'Resolution', 'Brightness', 'Refresh Rate', 'Lifespan', 'Protection', 'Viewing Angle']

const PANEL_SPECS = ['power', 'efficiency', 'dimensions', 'weight', 'tempCoeff', 'warranty']
const PANEL_LABELS = ['Peak Power', 'Efficiency', 'Dimensions', 'Weight', 'Temp. Coefficient', 'Warranty']

const BATTERY_SPECS = ['capacity', 'chemistry', 'cycles', 'efficiency', 'warranty', 'protection']
const BATTERY_LABELS = ['Capacity', 'Chemistry', 'Cycle Life', 'Round-trip Eff.', 'Warranty', 'Protection']

function ComponentCard({ item, specs, labels }) {
  return (
    <div className="card card-hover flex flex-col h-full overflow-hidden" style={{ borderRadius: 14 }}>
      <div className="h-1 w-full" style={{ background: item.color }} />
      <div className="p-6 flex-1">
        {item.badge && (
          <span className="text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full inline-block mb-4"
            style={{ background: `${item.color}18`, color: item.color, border: `1px solid ${item.color}35` }}>
            {item.badge}
          </span>
        )}
        <h3 className="font-display text-xl tracking-widest mb-2" style={{ color: 'var(--text)' }}>{item.name}</h3>
        <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>

        <div className="space-y-2">
          {specs.map((spec, i) => (
            <div key={spec} className="flex items-center justify-between py-2"
              style={{ borderBottom: '1px solid var(--border)' }}>
              <span className="text-xs font-medium" style={{ color: 'var(--text-faint)' }}>{labels[i]}</span>
              <span className="text-xs font-semibold" style={{ color: 'var(--text)' }}>{item[spec]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="p-5 pt-0">
        <Link to="/contact">
          <button className="btn-outline w-full justify-center text-xs py-2.5"
            style={{ borderColor: item.color, color: item.color }}>
            Request Quote →
          </button>
        </Link>
      </div>
    </div>
  )
}

export default function Products() {
  const [activeTab, setActiveTab] = useState('displays')
  const current = TABS.find(t => t.id === activeTab)
  const items = COMPONENTS[activeTab]
  const specs = activeTab === 'displays' ? DISPLAY_SPECS : activeTab === 'solarPanels' ? PANEL_SPECS : BATTERY_SPECS
  const labels = activeTab === 'displays' ? DISPLAY_LABELS : activeTab === 'solarPanels' ? PANEL_LABELS : BATTERY_LABELS

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="pt-44 pb-20 px-6 lg:px-12" style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <span className="eyebrow">Our Products</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(48px,7vw,88px)' }}>
              Three formats.<br /><span style={{ color: 'var(--text-faint)' }}>One mission.</span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed max-w-lg" style={{ color: 'var(--text-muted)' }}>
              From highway-scale impact to urban precision, every Solboard unit runs entirely on solar with enterprise-grade reliability.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Billboard products */}
      <section className="py-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {PRODUCTS.map((p, i) => (
            <AnimatedSection key={p.id} delay={i * 0.1}>
              <ProductCard product={p} />
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── Components Section ── */}
      <section className="py-20 px-6 lg:px-12" style={{ background: 'var(--bg-subtle)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-12">
            <span className="eyebrow">Components</span>
            <h2 className="section-title">
              Every part,<br /><span style={{ color: 'var(--text-faint)' }}>engineered to last.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed max-w-xl" style={{ color: 'var(--text-muted)' }}>
              Each Solboard unit is assembled from best-in-class components — displays, solar panels, and battery systems we stand behind.
            </p>
          </AnimatedSection>

          {/* Tab switcher */}
          <AnimatedSection delay={0.1} className="mb-10">
            <div className="flex flex-col sm:flex-row gap-3">
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-3 px-5 py-4 rounded-xl text-left transition-all duration-200 flex-1"
                  style={{
                    background: activeTab === tab.id ? 'var(--bg-card)' : 'transparent',
                    border: `1.5px solid ${activeTab === tab.id ? 'var(--accent)' : 'var(--border)'}`,
                    boxShadow: activeTab === tab.id ? '0 2px 16px var(--accent-dim)' : 'none',
                  }}>
                  <span className="text-2xl leading-none">{tab.icon}</span>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: activeTab === tab.id ? 'var(--accent-text)' : 'var(--text)' }}>
                      {tab.label}
                    </p>
                    <p className="text-xs mt-0.5 hidden sm:block" style={{ color: 'var(--text-faint)' }}>
                      {COMPONENTS[tab.id].length} models
                    </p>
                  </div>
                  {activeTab === tab.id && (
                    <span className="ml-auto text-xs font-semibold" style={{ color: 'var(--accent-text)' }}>●</span>
                  )}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Tab description */}
          <AnimatedSection key={activeTab} delay={0} className="mb-8">
            <div className="flex items-start gap-3 p-4 rounded-xl"
              style={{ background: 'var(--accent-dim)', border: '1px solid var(--accent)' }}>
              <span className="text-xl">{current.icon}</span>
              <p className="text-sm" style={{ color: 'var(--accent-text)' }}>{current.desc}</p>
            </div>
          </AnimatedSection>

          {/* Cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item, i) => (
              <AnimatedSection key={item.id} delay={i * 0.08}>
                <ComponentCard item={item} specs={specs} labels={labels} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 px-6 lg:px-12" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="mb-12">
            <span className="eyebrow">Spec Comparison</span>
            <h2 className="section-title">Side by side.</h2>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <th className="text-left py-3 pr-8 text-xs font-semibold tracking-widest uppercase"
                      style={{ color: 'var(--text-faint)' }}>Spec</th>
                    {PRODUCTS.map(p => (
                      <th key={p.id} className="text-left py-3 px-4 font-display text-lg tracking-widest"
                        style={{ color: p.color }}>{p.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[['Size','size'],['Brightness','nits','nits'],['Resolution','resolution'],['Battery','battery'],['Solar Array','solar'],['Uptime SLA','uptime']].map(([label,key,suf='']) => (
                    <tr key={key} className="transition-colors" style={{ borderBottom: '1px solid var(--border)' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <td className="py-3 pr-8 text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--text-faint)' }}>{label}</td>
                      {PRODUCTS.map(p => (
                        <td key={p.id} className="py-3 px-4 text-sm" style={{ color: 'var(--text-muted)' }}>
                          {p[key]}{suf}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="mb-10">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">Common questions.</h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <FAQAccordion items={FAQS} />
          </AnimatedSection>
        </div>
      </section>
    </PageWrapper>
  )
}

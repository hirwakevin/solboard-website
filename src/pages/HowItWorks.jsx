import { Link } from 'react-router-dom'
import PageWrapper from '@/components/utils/PageWrapper'
import AnimatedSection from '@/components/utils/AnimatedSection'
import EnergyDashboard from '@/components/ui/EnergyDashboard'
import FAQAccordion from '@/components/ui/FAQAccordion'
import { HOW_IT_WORKS_STEPS, FAQS } from '@/data'

export default function HowItWorks() {
  return (
    <PageWrapper>
      <section className="pt-44 pb-20 px-6 lg:px-12" style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <span className="eyebrow">Technology</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(48px,7vw,88px)' }}>
              Sun in.<br /><span style={{ color: 'var(--text-faint)' }}>Ads out.</span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed max-w-lg" style={{ color: 'var(--text-muted)' }}>
              Our technology turns sunlight into reliable, 24/7 billboard power. No magic — just good engineering.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 px-6 lg:px-12 max-w-7xl mx-auto">
        {HOW_IT_WORKS_STEPS.map((step, i) => (
          <AnimatedSection key={step.num} className={`grid lg:grid-cols-2 gap-14 items-center py-16 ${i !== HOW_IT_WORKS_STEPS.length - 1 ? 'border-b' : ''}`}
            style={{ borderColor: 'var(--border)' }}>
            <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: 'var(--text-faint)' }}>
                <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
                  style={{ background: 'var(--accent-dim)', color: 'var(--accent-text)', border: '1px solid var(--accent)' }}>
                  {i + 1}
                </span>
                Step {step.num}
              </div>
              <h2 className="font-display leading-none tracking-wide mb-5" style={{ fontSize: 'clamp(36px,5vw,56px)', color: 'var(--text)' }}>
                {step.title}
              </h2>
              <p className="text-sm leading-relaxed max-w-md" style={{ color: 'var(--text-muted)' }}>{step.desc}</p>
            </div>
            <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="card p-12 flex flex-col items-center justify-center text-center" style={{ borderRadius: 16, minHeight: 200 }}>
                <span className="text-5xl mb-4 animate-float block">{step.icon}</span>
                <h3 className="font-display text-2xl tracking-widest" style={{ color: 'var(--accent-text)' }}>{step.title}</h3>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </section>

      {/* Dashboard */}
      <section className="py-20 px-6 lg:px-12" style={{ background: 'var(--bg-subtle)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <AnimatedSection>
            <span className="eyebrow">Live Monitoring</span>
            <h2 className="section-title mb-5">Your campaign,<br /><span style={{ color: 'var(--text-faint)' }}>always in control.</span></h2>
            <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
              Every Solboard streams live data to our cloud dashboard. Monitor energy output, battery state, display status, and content delivery — 24/7, from any device.
            </p>
            <ul className="space-y-3 mb-8">
              {['Real-time solar harvest monitoring','Battery state-of-charge alerts','Remote content scheduling','Uptime and health notifications'].map(item => (
                <li key={item} className="flex items-center gap-2.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-xs"
                    style={{ background: 'var(--accent-dim)', color: 'var(--accent-text)' }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/contact"><button className="btn-primary">Request a Demo →</button></Link>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <EnergyDashboard />
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="mb-10">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">Still have questions?</h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <FAQAccordion items={FAQS} />
          </AnimatedSection>
        </div>
      </section>
    </PageWrapper>
  )
}

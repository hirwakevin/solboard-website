import { Link } from 'react-router-dom'
import PageWrapper from '@/components/utils/PageWrapper'
import AnimatedSection from '@/components/utils/AnimatedSection'
import StatCounter from '@/components/ui/StatCounter'
import { TEAM, STATS } from '@/data'

export default function About() {
  return (
    <PageWrapper>
      <section className="pt-44 pb-20 px-6 lg:px-12" style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <span className="eyebrow">About Solboard</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(48px,7vw,88px)' }}>
              We believe<br />advertising<br /><span className="text-gradient-green">can be clean.</span>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <AnimatedSection>
            <span className="eyebrow">Our Mission</span>
            <h2 className="section-title mb-6">Bold ads.<br /><span style={{ color: 'var(--text-faint)' }}>Clean energy.</span></h2>
            <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <p>Solboard was founded on a simple premise: outdoor advertising in Africa doesn't have to rely on unreliable grid power. The sun shines here better than almost anywhere on earth. We decided to use it.</p>
              <p>Our solar-powered digital billboards deliver the same — and often better — performance than conventional electric displays, while eliminating the carbon footprint, the power bills, and the dependency on infrastructure that doesn't always work.</p>
              <p>We're not just selling billboard space. We're building the infrastructure for sustainable, connected, outdoor media across East Africa.</p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <div key={i} className="card p-6" style={{ borderRadius: 12 }}>
                  <StatCounter value={s.value} suffix={s.suffix} label={s.label} />
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6 lg:px-12" style={{ background: 'var(--bg-subtle)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-12">
            <span className="eyebrow">The Team</span>
            <h2 className="section-title">Built by people who<br /><span style={{ color: 'var(--text-faint)' }}>give a damn.</span></h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM.map((m, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="card card-hover p-6" style={{ borderRadius: 12 }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 font-display text-xl"
                    style={{ background: 'var(--accent-dim)', color: 'var(--accent-text)', border: '1px solid var(--accent)' }}>
                    {m.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="font-semibold text-sm mb-0.5" style={{ color: 'var(--text)' }}>{m.name}</h3>
                  <p className="text-xs font-semibold mb-3" style={{ color: 'var(--accent-text)' }}>{m.role}</p>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{m.bio}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="mb-12">
            <span className="eyebrow">Our Values</span>
            <h2 className="section-title">What drives<br /><span style={{ color: 'var(--text-faint)' }}>every decision.</span></h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: '☀', title: 'Solar First', body: 'Every product decision starts with: can we do this on solar? Usually yes.' },
              { icon: '◉', title: 'Reliability Above All', body: '99.97% uptime is not a goal — it is the floor. Your campaign never sleeps.' },
              { icon: '🌍', title: 'Built for Africa', body: 'Designed for African climates and market realities. Not adapted — built.' },
            ].map((v, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="card card-hover p-8" style={{ borderRadius: 12 }}>
                  <span className="text-2xl block mb-4">{v.icon}</span>
                  <h3 className="font-semibold text-sm mb-2" style={{ color: 'var(--text)' }}>{v.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{v.body}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 text-center" style={{ background: 'var(--bg-subtle)', borderTop: '1px solid var(--border)' }}>
        <AnimatedSection>
          <h2 className="font-display text-4xl lg:text-6xl tracking-widest mb-4" style={{ color: 'var(--text)' }}>Want to work with us?</h2>
          <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>We're always open to partnerships, clients, and great people.</p>
          <Link to="/contact"><button className="btn-primary">Get in Touch →</button></Link>
        </AnimatedSection>
      </section>
    </PageWrapper>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Leaf, Wifi } from 'lucide-react'
import PageWrapper from '@/components/utils/PageWrapper'
import AnimatedSection from '@/components/utils/AnimatedSection'
import BillboardMockup from '@/components/ui/BillboardMockup'
import StatCounter from '@/components/ui/StatCounter'
import FeatureCard from '@/components/ui/FeatureCard'
import EnergyDashboard from '@/components/ui/EnergyDashboard'
import { STATS, FEATURES } from '@/data'

function SunOrb() {
  const [angle, setAngle] = useState(0)
  useEffect(() => {
    let raf; let start = null
    const go = ts => { if (!start) start = ts; setAngle(((ts - start) / 1000) * 8); raf = requestAnimationFrame(go) }
    raf = requestAnimationFrame(go)
    return () => cancelAnimationFrame(raf)
  }, [])
  const rad = ((angle % 180) * Math.PI) / 180
  const x = 50 + 38 * Math.cos(Math.PI - rad)
  const y = 58 - 36 * Math.sin(rad)
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 75" preserveAspectRatio="none">
      <defs>
        <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4ade80" stopOpacity="0.5"/>
          <stop offset="50%" stopColor="#22c55e" stopOpacity="0.15"/>
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx="16" ry="16" fill="url(#sunGrad)" />
      <ellipse cx={x} cy={y} rx="4" ry="4" fill="#4ade80" opacity="0.7" />
    </svg>
  )
}

export default function Home() {
  return (
    <PageWrapper>
      {/* ── Hero ── */}
      <section className="min-h-screen flex flex-col relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0" style={{ background: 'var(--bg)' }} />
        <div className="absolute inset-0 grid-dots opacity-100" />
        <SunOrb />

        {/* Accent blobs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-[0.06] pointer-events-none"
          style={{ background: 'var(--accent)' }} />
        <div className="absolute bottom-1/3 left-1/4 w-72 h-72 rounded-full blur-[100px] opacity-[0.04] pointer-events-none"
          style={{ background: 'var(--accent)' }} />

        <div className="relative z-10 flex-1 flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full pt-36 pb-16 grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'var(--accent-text)' }}>
                  Solar-Powered Digital Billboards
                </span>
              </div>
              <h1 className="font-display leading-none tracking-wide mb-5" style={{ fontSize: 'clamp(52px,7vw,88px)', color: 'var(--text)' }}>
                Outdoor<br />advertising,<br />
                <span className="text-gradient-green">powered by<br />daylight.</span>
              </h1>
              <p className="text-base leading-relaxed mb-8 max-w-md" style={{ color: 'var(--text-muted)' }}>
                We build and operate solar-powered digital billboards that run 24/7 — zero electricity bills, zero emissions. Bold advertising meets responsible energy.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/locations"><button className="btn-primary">Explore Locations <ArrowRight size={15}/></button></Link>
                <Link to="/how-it-works"><button className="btn-outline">How It Works</button></Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-4 mt-8 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
                {[
                  { icon: Leaf, label: 'Zero emissions' },
                  { icon: Zap, label: '24/7 uptime' },
                  { icon: Wifi, label: 'Cloud managed' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                    <Icon size={14} style={{ color: 'var(--accent-text)' }} />
                    {label}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — billboard */}
            <motion.div
              className="flex justify-center animate-float"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
              <BillboardMockup size="lg" />
            </motion.div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10" style={{ background: 'var(--bg-subtle)', borderTop: '1px solid var(--border)' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-2 lg:grid-cols-4 divide-x"
            style={{ borderColor: 'var(--border)' }}>
            {STATS.map((s, i) => (
              <div key={i} className="py-8 px-6 lg:px-10">
                <StatCounter value={s.value} suffix={s.suffix} label={s.label} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-28 px-6 lg:px-12 max-w-7xl mx-auto">
        <AnimatedSection className="mb-14">
          <span className="eyebrow">What makes us different</span>
          <h2 className="section-title">Built for the<br /><span style={{ color: 'var(--text-faint)' }}>open road.</span></h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => <FeatureCard key={i} {...f} delay={i * 0.07} />)}
        </div>
      </section>

      {/* ── How it works teaser ── */}
      <section className="py-24" style={{ background: 'var(--bg-subtle)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <span className="eyebrow">How it works</span>
            <h2 className="section-title mb-5">Sun in.<br /><span style={{ color: 'var(--text-faint)' }}>Ads out.</span></h2>
            <p className="text-sm leading-relaxed mb-8 max-w-md" style={{ color: 'var(--text-muted)' }}>
              Solar panels harvest energy all day. Smart battery systems keep your display running all night. A cloud dashboard lets you control everything from anywhere.
            </p>
            <Link to="/how-it-works"><button className="btn-primary">See the Full Process <ArrowRight size={15}/></button></Link>
          </AnimatedSection>
          <AnimatedSection direction="right" delay={0.15}>
            <EnergyDashboard />
          </AnimatedSection>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-36 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] rounded-full blur-[100px] opacity-[0.06] pointer-events-none"
          style={{ background: 'var(--accent)' }} />
        <AnimatedSection className="relative z-10">
          <span className="eyebrow justify-center">Ready to get started?</span>
          <h2 className="section-title mb-4">
            Advertise with<br /><span className="text-gradient-green">the sun.</span>
          </h2>
          <p className="text-sm mb-10 max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
            Join brands already shining brighter — sustainably.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact"><button className="btn-primary">Get a Free Quote <ArrowRight size={15}/></button></Link>
            <Link to="/products"><button className="btn-outline">View Products</button></Link>
          </div>
        </AnimatedSection>
      </section>
    </PageWrapper>
  )
}

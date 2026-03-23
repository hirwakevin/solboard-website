import AnimatedSection from '@/components/utils/AnimatedSection'

export default function FeatureCard({ icon, title, desc, delay = 0 }) {
  return (
    <AnimatedSection delay={delay}>
      <div className="card card-hover p-8 h-full" style={{ borderRadius: 12 }}>
        <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-5 text-lg"
          style={{ background: 'var(--accent-dim)', border: '1px solid var(--accent)' }}>
          {icon}
        </div>
        <h3 className="font-semibold text-base mb-2" style={{ color: 'var(--text)' }}>{title}</h3>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{desc}</p>
      </div>
    </AnimatedSection>
  )
}

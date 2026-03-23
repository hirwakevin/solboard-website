import { Link } from 'react-router-dom'
import PageWrapper from '@/components/utils/PageWrapper'

export default function NotFound() {
  return (
    <PageWrapper>
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative">
        <div className="absolute inset-0 grid-dots opacity-60" />
        <div className="relative z-10">
          <p className="font-display leading-none mb-2" style={{ fontSize: 160, color: 'var(--border-strong)' }}>404</p>
          <h1 className="font-display text-5xl tracking-widest mb-4" style={{ fontSize: 'clamp(32px,5vw,60px)', color: 'var(--text)', marginTop: -24 }}>
            Off the grid.
          </h1>
          <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>
            This page doesn't exist — but our billboards do.
          </p>
          <Link to="/"><button className="btn-primary">Back to Home →</button></Link>
        </div>
      </section>
    </PageWrapper>
  )
}

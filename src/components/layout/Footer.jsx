import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import { SITE, NAV_LINKS } from '@/data'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-subtle)', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0"
              style={{ background: 'var(--accent-dim)', border: '1px solid var(--accent)' }}>
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="3" fill="var(--accent)"/>
                <line x1="8" y1="1" x2="8" y2="3.5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="8" y1="12.5" x2="8" y2="15" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="1" y1="8" x2="3.5" y2="8" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="12.5" y1="8" x2="15" y2="8" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="3" y1="3" x2="4.8" y2="4.8" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="11.2" y1="11.2" x2="13" y2="13" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="font-display text-lg tracking-widest" style={{ color: 'var(--text)' }}>{SITE.name}</span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs mb-6" style={{ color: 'var(--text-muted)' }}>
            {SITE.description} Powered by the sun, managed from the cloud.
          </p>
          <div className="flex gap-3">
            {[
              { label: 'TW', href: SITE.social.twitter },
              { label: 'LI', href: SITE.social.linkedin },
              { label: 'IG', href: SITE.social.instagram },
            ].map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                className="w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold transition-colors"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: 'var(--text-faint)' }}>Navigation</p>
          <ul className="space-y-3">
            {NAV_LINKS.map(l => (
              <li key={l.href}>
                <Link to={l.href} className="text-sm transition-colors hover:text-accent"
                  style={{ color: 'var(--text-muted)' }}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: 'var(--text-faint)' }}>Contact</p>
          <ul className="space-y-4">
            {[
              { icon: Mail, val: SITE.email },
              { icon: Phone, val: SITE.phone },
              { icon: MapPin, val: SITE.address },
            ].map(({ icon: Icon, val }, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                <Icon size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--accent-text)' }} />
                {val}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-2"
        style={{ borderTop: '1px solid var(--border)' }}>
        <p className="text-xs" style={{ color: 'var(--text-faint)' }}>© 2026 {SITE.name}. All rights reserved.</p>
        <p className="text-xs flex items-center gap-1.5" style={{ color: 'var(--text-faint)' }}>
          <span style={{ color: 'var(--accent-text)' }}>☀</span> Powered by the sun
        </p>
      </div>
    </footer>
  )
}

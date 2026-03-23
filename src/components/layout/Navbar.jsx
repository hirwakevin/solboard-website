import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollY } from '@/hooks/useScrollY'
import { useTheme } from '@/context/ThemeContext'
import { NAV_LINKS, SITE } from '@/data'

export default function Navbar() {
  const scrollY = useScrollY()
  const { toggle, isDark } = useTheme()
  const [open, setOpen] = useState(false)
  const scrolled = scrollY > 40

  return (
    <>
      <header
        className="fixed top-[34px] left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'var(--nav-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: `1px solid ${scrolled ? 'var(--border)' : 'transparent'}`,
          padding: scrolled ? '14px 0' : '22px 0',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'var(--accent-dim)', border: '1px solid var(--accent)' }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="3" fill="var(--accent)"/>
                <line x1="8" y1="1" x2="8" y2="3.5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="8" y1="12.5" x2="8" y2="15" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="1" y1="8" x2="3.5" y2="8" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="12.5" y1="8" x2="15" y2="8" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="3" y1="3" x2="4.8" y2="4.8" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="11.2" y1="11.2" x2="13" y2="13" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="13" y1="3" x2="11.2" y2="4.8" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="4.8" y1="11.2" x2="3" y2="13" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="font-display text-lg tracking-widest" style={{ color: 'var(--text)' }}>{SITE.name}</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map(l => (
              <NavLink key={l.href} to={l.href}
                className={({ isActive }) => `nav-link${isActive ? ' text-accent font-semibold' : ''}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button onClick={toggle} aria-label="Toggle theme"
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              {isDark
                ? <Sun size={15} style={{ color: 'var(--text-muted)' }} />
                : <Moon size={15} style={{ color: 'var(--text-muted)' }} />}
            </button>
            <Link to="/contact"><button className="btn-primary py-2.5 px-5 text-sm">Book a Site</button></Link>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <button onClick={toggle}
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button onClick={() => setOpen(!open)}
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col pt-28 px-6"
            style={{ background: 'var(--bg)' }}
          >
            <nav className="flex flex-col">
              {NAV_LINKS.map((l, i) => (
                <motion.div key={l.href} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{ borderBottom: '1px solid var(--border)' }}>
                  <NavLink to={l.href} onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block py-4 font-display text-3xl tracking-widest transition-colors ${isActive ? 'text-accent' : ''}`
                    }
                    style={{ color: 'var(--text)' }}>
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="mt-8">
              <Link to="/contact" onClick={() => setOpen(false)}>
                <button className="btn-primary w-full justify-center">Book a Site</button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

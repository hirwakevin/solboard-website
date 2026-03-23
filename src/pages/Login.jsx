import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, ArrowRight, Sun, Moon } from 'lucide-react'
import PageWrapper from '@/components/utils/PageWrapper'
import { useTheme } from '@/context/ThemeContext'
import { SITE } from '@/data'

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="3" fill="#fbbf24"/>
      <line x1="8" y1="1" x2="8" y2="3.5" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="8" y1="12.5" x2="8" y2="15" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="1" y1="8" x2="3.5" y2="8" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="12.5" y1="8" x2="15" y2="8" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="3" y1="3" x2="4.8" y2="4.8" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="11.2" y1="11.2" x2="13" y2="13" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="13" y1="3" x2="11.2" y2="4.8" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="4.8" y1="11.2" x2="3" y2="13" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

function SunBg() {
  const [angle, setAngle] = useState(0)
  useEffect(() => {
    let raf; let start = null
    const go = ts => {
      if (!start) start = ts
      setAngle(((ts - start) / 1000) * 6)
      raf = requestAnimationFrame(go)
    }
    raf = requestAnimationFrame(go)
    return () => cancelAnimationFrame(raf)
  }, [])
  const rad = ((angle % 360) * Math.PI) / 180
  const x = 50 + 35 * Math.cos(rad)
  const y = 50 + 35 * Math.sin(rad)
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <radialGradient id="loginSunGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.4"/>
          <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.12"/>
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx="22" ry="22" fill="url(#loginSunGrad)" />
      <ellipse cx={x} cy={y} rx="4.5" ry="4.5" fill="#fbbf24" opacity="0.65" />
    </svg>
  )
}

export default function Login() {
  const { toggle, isDark } = useTheme()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 1400))
    setLoading(false)
    setError('Invalid email or password. Please try again.')
  }

  return (
    <PageWrapper>
      <div className="min-h-screen grid lg:grid-cols-2">

        {/* ── Left panel — branding ── */}
        <div className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden"
          style={{ background: '#0d0f12' }}>

          <SunBg />

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 relative z-10">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(251,191,36,0.15)', border: '1px solid rgba(251,191,36,0.35)' }}>
              <SunIcon />
            </div>
            <span className="font-display text-lg tracking-widest text-white">{SITE.name}</span>
          </Link>

          {/* Headline */}
          <div className="relative z-10">
            <p className="font-display leading-tight tracking-wide text-white mb-5"
              style={{ fontSize: 'clamp(36px, 4vw, 52px)' }}>
              The sun powers<br />
              <span style={{ color: '#fbbf24' }}>your message.</span>
            </p>
            <p className="text-sm leading-relaxed max-w-sm"
              style={{ color: 'rgba(255,255,255,0.4)' }}>
              Access your Solboard dashboard to manage campaigns, monitor solar energy output, and track impressions — all in one place.
            </p>
          </div>

          {/* Bottom stats */}
          <div className="relative z-10 grid grid-cols-3 gap-3">
            {[['99.97%', 'Uptime SLA'], ['24/7', 'Always On'], ['0 kg', 'CO₂/year']].map(([val, label]) => (
              <div key={label} className="p-4 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <p className="font-display text-2xl tracking-widest mb-1" style={{ color: '#fbbf24' }}>{val}</p>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right panel — form ── */}
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 relative"
          style={{ background: 'var(--bg)' }}>

          {/* Top actions */}
          <div className="absolute top-6 right-6 flex items-center gap-3">
            <button onClick={toggle} aria-label="Toggle theme"
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              {isDark
                ? <Sun size={15} style={{ color: 'var(--text-muted)' }} />
                : <Moon size={15} style={{ color: 'var(--text-muted)' }} />}
            </button>
            <Link to="/" className="text-xs font-medium transition-colors hover:underline"
              style={{ color: 'var(--text-muted)' }}>
              ← Back to site
            </Link>
          </div>

          {/* Mobile logo */}
          <Link to="/" className="flex items-center gap-2.5 mb-10 lg:hidden">
            <div className="w-7 h-7 rounded-md flex items-center justify-center"
              style={{ background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.3)' }}>
              <SunIcon />
            </div>
            <span className="font-display text-lg tracking-widest" style={{ color: 'var(--text)' }}>{SITE.name}</span>
          </Link>

          <div className="max-w-sm w-full mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>

              <h1 className="font-display text-4xl tracking-widest mb-1" style={{ color: 'var(--text)' }}>
                Welcome back.
              </h1>
              <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>
                Sign in to your Solboard account.
              </p>

              <form onSubmit={submit} className="space-y-4">
                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase mb-1.5"
                    style={{ color: 'var(--text-muted)' }}>
                    Email
                  </label>
                  <input
                    name="email" type="email" required
                    value={form.email} onChange={handle}
                    className="input-field" placeholder="you@company.com"
                    autoComplete="email"
                  />
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase"
                      style={{ color: 'var(--text-muted)' }}>
                      Password
                    </label>
                    <button type="button" className="text-xs font-semibold hover:underline"
                      style={{ color: 'var(--accent-text)' }}>
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      name="password" type={showPass ? 'text' : 'password'} required
                      value={form.password} onChange={handle}
                      className="input-field pr-11" placeholder="••••••••"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(s => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded transition-colors"
                      style={{ color: 'var(--text-faint)' }}>
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Error message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                    className="text-xs px-4 py-3 rounded-lg font-medium"
                    style={{
                      background: 'rgba(239,68,68,0.08)',
                      border: '1px solid rgba(239,68,68,0.2)',
                      color: '#ef4444',
                    }}>
                    {error}
                  </motion.div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ marginTop: 8 }}>
                  {loading ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>Sign In <ArrowRight size={15} /></>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
                <span className="text-xs" style={{ color: 'var(--text-faint)' }}>or</span>
                <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
              </div>

              {/* Google SSO */}
              <button className="btn-outline w-full justify-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>

              <p className="text-xs text-center mt-6" style={{ color: 'var(--text-muted)' }}>
                Don't have an account?{' '}
                <Link to="/contact" className="font-semibold hover:underline"
                  style={{ color: 'var(--accent-text)' }}>
                  Request access
                </Link>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

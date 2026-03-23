import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'
import PageWrapper from '@/components/utils/PageWrapper'
import AnimatedSection from '@/components/utils/AnimatedSection'
import { SITE } from '@/data'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', interest: 'advertising', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const submit = async e => {
    e.preventDefault(); setLoading(true)
    await new Promise(r => setTimeout(r, 1400))
    setSubmitted(true); setLoading(false)
  }

  return (
    <PageWrapper>
      <section className="pt-44 pb-20 px-6 lg:px-12" style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <span className="eyebrow">Contact</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(48px,7vw,88px)' }}>
              Let's talk<br /><span className="text-gradient-green">billboards.</span>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_380px] gap-16">
          <AnimatedSection>
            {submitted ? (
              <div className="flex flex-col gap-5 py-12">
                <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: 'var(--accent-dim)' }}>
                  <CheckCircle size={24} style={{ color: 'var(--accent-text)' }} />
                </div>
                <h2 className="font-display text-4xl tracking-widest" style={{ color: 'var(--text)' }}>Message Received.</h2>
                <p className="text-sm leading-relaxed max-w-md" style={{ color: 'var(--text-muted)' }}>
                  Thank you for reaching out. Our team will get back to you within 24 hours with availability and pricing for your preferred location.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Full Name *</label>
                    <input name="name" required value={form.name} onChange={handle} className="input-field" placeholder="Your name"/>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Email *</label>
                    <input name="email" type="email" required value={form.email} onChange={handle} className="input-field" placeholder="you@company.com"/>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Company</label>
                  <input name="company" value={form.company} onChange={handle} className="input-field" placeholder="Your company name"/>
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>I'm interested in</label>
                  <select name="interest" value={form.interest} onChange={handle} className="input-field">
                    <option value="advertising">Advertising on a Solboard</option>
                    <option value="partnership">Partnership / Distribution</option>
                    <option value="installation">Installation Enquiry</option>
                    <option value="investment">Investment</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Message *</label>
                  <textarea name="message" required value={form.message} onChange={handle} rows={5} className="input-field resize-none"
                    placeholder="Tell us about your campaign, preferred location, and timeline..."/>
                </div>
                <button type="submit" disabled={loading} className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed">
                  {loading ? 'Sending...' : <><Send size={14}/> Send Message</>}
                </button>
              </form>
            )}
          </AnimatedSection>

          <AnimatedSection delay={0.15} className="flex flex-col gap-5">
            <div className="card p-6" style={{ borderRadius: 14 }}>
              <h3 className="font-semibold text-base mb-5" style={{ color: 'var(--text)' }}>Contact Info</h3>
              <ul className="space-y-4">
                {[{ icon: Mail, val: SITE.email }, { icon: Phone, val: SITE.phone }, { icon: MapPin, val: SITE.address }].map(({ icon: Icon, val }, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: 'var(--text-muted)' }}>
                    <Icon size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--accent-text)' }}/>
                    {val}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6" style={{ borderRadius: 14 }}>
              <h3 className="font-semibold text-sm mb-2" style={{ color: 'var(--text)' }}>Response Time</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                We respond to all enquiries within <span style={{ color: 'var(--accent-text)', fontWeight: 600 }}>24 hours</span>, Monday to Friday.
              </p>
            </div>

            <div className="p-5 rounded-xl" style={{ background: 'var(--accent-dim)', border: '1px solid var(--accent)' }}>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--accent-text)' }}>
                <span className="font-semibold">First campaign — free setup.</span> We waive the installation fee on your first Solboard booking.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageWrapper>
  )
}

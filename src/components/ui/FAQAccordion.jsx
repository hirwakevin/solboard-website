import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

export default function FAQAccordion({ items }) {
  const [open, setOpen] = useState(null)
  return (
    <div>
      {items.map((item, i) => (
        <div key={i} style={{ borderBottom: '1px solid var(--border)' }}>
          <button onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-start justify-between gap-6 py-5 text-left">
            <span className="text-sm font-medium" style={{ color: open === i ? 'var(--accent-text)' : 'var(--text)' }}>
              {item.q}
            </span>
            <span className="flex-shrink-0 mt-0.5" style={{ color: 'var(--accent-text)' }}>
              {open === i ? <Minus size={15} /> : <Plus size={15} />}
            </span>
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}
                className="overflow-hidden">
                <p className="pb-5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

import { AnimatePresence, motion } from 'motion/react'
import { Check as CheckIcon, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { IconButton } from './buttons'
import { cx } from './cx'

/* Overlays: first-time tip (light card, pointer, dark button), bottom sheet, toast */

/* ---------- Sheet ---------- */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: ReactNode; children: ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="absolute inset-0 z-40 flex flex-col justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button aria-label="Close" className="absolute inset-0 bg-black/55" onClick={onClose} />
          <motion.div role="dialog" aria-label={typeof title === 'string' ? title : undefined}
            className="relative max-h-[85%] overflow-y-auto rounded-t-[28px] bg-surface px-5 pt-3 pb-8"
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 320 }}>
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" />
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[20px] font-semibold">{title}</h2>
              <IconButton label="Close" onClick={onClose} className="h-8 w-8 bg-elevated"><X size={16} /></IconButton>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ---------- First-time tip ---------- */
export function Tip({ step, title, children, onNext, onSkip, next = 'Next', pointer }: { step?: string; title: string; children: ReactNode; onNext?: () => void; onSkip?: () => void; next?: string; pointer?: 'top' | 'bottom' }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="relative rounded-2xl bg-ink p-4 text-bg shadow-2xl">
      {pointer && <span className={cx('absolute left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-ink', pointer === 'top' ? '-top-1.5' : '-bottom-1.5')} />}
      {step && <div className="text-[11px] font-medium text-bg/55">{step}</div>}
      <div className="mt-0.5 text-[16px] font-bold">{title}</div>
      <p className="mt-1.5 text-[13px] leading-snug text-bg/75">{children}</p>
      <div className="mt-3 flex items-center justify-between">
        {onSkip ? <button onClick={onSkip} className="text-[13px] font-semibold text-bg/60">Skip tips</button> : <span />}
        <button onClick={onNext} className="h-8 rounded-full bg-bg px-4 text-[13px] font-semibold text-ink">{next}</button>
      </div>
    </motion.div>
  )
}

/* ---------- Toast ---------- */
export function Toast({ msg, onDone }: { msg: string | null; onDone: () => void }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.div key={msg} role="status" className="absolute inset-x-4 bottom-28 z-50 flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-[14px] font-semibold text-bg shadow-2xl"
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
          onAnimationComplete={() => setTimeout(onDone, 1800)}>
          <span className="grid h-6 w-6 place-items-center rounded-full bg-lime"><CheckIcon size={14} strokeWidth={3} /></span>{msg}
        </motion.div>
      )}
    </AnimatePresence>
  )
}


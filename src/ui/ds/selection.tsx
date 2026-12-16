import { Check, Lock } from 'lucide-react'
import type { ReactNode } from 'react'
import { cx } from './cx'

/* Selection controls.
   Checkbox      square, TP/SL, Iceberg, Show current, terms        checked / unchecked
   CheckCircle   round, multi-select: starter pairs, first steps    checked / unchecked / current / locked
   Radio         one of many: document type                         selected / unselected
   Toggle        Auto-compound, Hide account, On home               on / off */

export function Checkbox({ checked, label, onChange, size = 'md' }: { checked: boolean; label?: ReactNode; onChange?: (v: boolean) => void; size?: 'md' | 'sm' }) {
  const box = size === 'md' ? 'h-[18px] w-[18px]' : 'h-4 w-4'
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-[13px]">
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange?.(e.target.checked)} />
      <span className={cx('grid shrink-0 place-items-center rounded-[4px] transition peer-focus-visible:ring-2 peer-focus-visible:ring-lime', box, checked ? 'bg-lime text-bg' : 'border-[1.5px] border-muted/70')}>
        {checked && <Check size={12} strokeWidth={3.2} />}
      </span>
      {label}
    </label>
  )
}

export type CheckState = 'checked' | 'unchecked' | 'current' | 'locked'
export function CheckCircle({ state: st, on, size = 26 }: { state?: CheckState; on?: boolean; size?: number }) {
  const state: CheckState = st ?? (on ? 'checked' : 'unchecked')
  return (
    <span style={{ width: size, height: size }} className={cx('grid shrink-0 place-items-center rounded-full transition',
      state === 'checked' && 'bg-lime text-bg',
      state === 'unchecked' && 'border-2 border-muted/60',
      state === 'current' && 'border-2 border-lime',
      state === 'locked' && 'border-2 border-line')}>
      {state === 'checked' && <Check size={size * 0.5} strokeWidth={3} />}
    </span>
  )
}

export function Radio({ selected }: { selected: boolean }) {
  return (
    <span className={cx('grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] transition', selected ? 'border-ink' : 'border-muted/70')}>
      {selected && <span className="h-2.5 w-2.5 rounded-full bg-ink" />}
    </span>
  )
}

/* Pill row with a radio on the right: Passport, ID card */
export function RadioRow({ label, selected, onSelect }: { label: string; selected: boolean; onSelect?: () => void }) {
  return (
    <button type="button" role="radio" aria-checked={selected} onClick={onSelect}
      className="flex h-[52px] w-full items-center justify-between rounded-full bg-surface px-4 text-left text-[14px] transition active:bg-elevated">
      {label}<Radio selected={selected} />
    </button>
  )
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange?: (v: boolean) => void; label?: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange?.(!on)}
      className={cx('relative h-6 w-10 shrink-0 rounded-full transition', on ? 'bg-lime' : 'bg-elevated')}>
      <span className={cx('absolute top-1 h-4 w-4 rounded-full transition-all', on ? 'left-5 bg-bg' : 'left-1 bg-muted')} />
    </button>
  )
}

/* Segmented control.
   light  white active segment: Buy / Sell, Spot / Derivative, Profile tabs
   dark   elevated active segment: Chart / Trade, My positions / Available */
export function Segmented<T extends string>({ value, options, onChange, size = 'md', tone = 'light', className }: { value: T; options: { v: T; label: ReactNode }[]; onChange?: (v: T) => void; size?: 'md' | 'sm'; tone?: 'light' | 'dark'; className?: string }) {
  return (
    <div role="tablist" className={cx('flex gap-1 rounded-full bg-surface p-1', className)}>
      {options.map((o) => (
        <button key={o.v} type="button" role="tab" aria-selected={o.v === value} onClick={() => onChange?.(o.v)}
          className={cx('flex-1 rounded-full font-medium whitespace-nowrap transition', size === 'md' ? 'h-10 px-3 text-[15px]' : 'h-7 px-3 text-[12px]',
            o.v === value ? (tone === 'light' ? 'bg-ink text-bg' : 'bg-elevated text-ink') : 'text-muted')}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

/* Filter chips: Favorites · Popular · New, All · Basics · Deposit, payment methods */
/* tone solid: white active chip on surface chips (Favorites, Popular). tone soft: elevated active, others plain text (sector filter All · Solana · RWA) */
export function Chips<T extends string>({ value, options, onChange, size = 'md', tone = 'solid' }: { value: T; options: T[]; onChange?: (v: T) => void; size?: 'md' | 'sm'; tone?: 'solid' | 'soft' }) {
  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto">
      {options.map((o) => (
        <button key={o} type="button" onClick={() => onChange?.(o)} aria-pressed={o === value}
          className={cx('shrink-0 rounded-full font-medium transition', size === 'md' ? 'h-9 px-4 text-[14px]' : 'h-7 px-3 text-[12px]', tone === 'solid' ? (o === value ? 'bg-ink text-bg' : 'bg-surface text-muted') : (o === value ? 'bg-elevated text-ink' : 'text-muted'))}>
          {o}
        </button>
      ))}
    </div>
  )
}

/* Text tabs with a short lime underline: Cryptocurrency / Account, Price / Information, Open orders */
export function TextTabs<T extends string>({ value, options, onChange, size = 'md' }: { value: T; options: T[]; onChange?: (v: T) => void; size?: 'md' | 'sm' }) {
  return (
    <div className="no-scrollbar flex gap-5 overflow-x-auto">
      {options.map((o) => (
        <button key={o} type="button" onClick={() => onChange?.(o)} aria-pressed={o === value} className={cx('relative shrink-0 pb-2 font-medium transition', size === 'md' ? 'text-[15px]' : 'text-[12px]', o === value ? 'text-ink' : 'text-muted')}>
          {o}
          {o === value && <span className="absolute bottom-0 left-0 h-[3px] w-5 rounded-full bg-lime" />}
        </button>
      ))}
    </div>
  )
}

/* Step progress, as in "Your first steps" and Academy */
export function StepProgress({ total, done }: { total: number; done: number }) {
  return (
    <div className="flex gap-1.5" aria-label={`${done} of ${total}`}>
      {Array.from({ length: total }, (_, i) => <span key={i} className={cx('h-1 flex-1 rounded-full', i < done ? 'bg-lime' : 'bg-elevated')} />)}
    </div>
  )
}

/* Amount slider on the trade form */
export function Slider({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  return (
    <div className="relative h-4">
      <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-elevated" />
      <div className="absolute top-1/2 left-0 h-[3px] -translate-y-1/2 rounded-full bg-lime" style={{ width: `${value}%` }} />
      {[0, 25, 50, 75, 100].map((t) => <span key={t} className={cx('absolute top-1/2 h-1.5 w-1.5 -translate-1/2 rounded-full', t <= value ? 'bg-lime' : 'bg-line')} style={{ left: `${t}%` }} />)}
      <span className="absolute top-1/2 h-3.5 w-3.5 -translate-1/2 rounded-full bg-ink" style={{ left: `${value}%` }} />
      <input type="range" min={0} max={100} value={value} onChange={(e) => onChange?.(+e.target.value)} aria-label="Amount" className="absolute inset-0 w-full opacity-0" />
    </div>
  )
}

export { Lock }

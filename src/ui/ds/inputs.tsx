import { AlertCircle, ArrowUpDown, ChevronDown, Copy, Eye, EyeOff, ScanLine, Search, X } from 'lucide-react'
import { useRef, useState } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { cx } from './cx'

/* Fields, as drawn in the screens. States drawn: empty, filled, focused (lime ring), error (orange ring + message).
   Disabled is not drawn for fields. */

type State = 'default' | 'focus' | 'error'
const ring = (s: State) => (s === 'error' ? 'ring-1 ring-down' : s === 'focus' ? 'ring-1 ring-lime' : 'ring-1 ring-transparent focus-within:ring-lime')

/* Text field: label above, pill, optional clear or password toggle. Sign-up screen. */
export function TextField({ label, error, hint, clearable, password, state, className, ...p }: { label?: string; error?: string; hint?: ReactNode; clearable?: boolean; password?: boolean; state?: 'focus' } & InputHTMLAttributes<HTMLInputElement>) {
  const [show, setShow] = useState(false)
  const ref = useRef<HTMLInputElement>(null)
  const s: State = error ? 'error' : state ?? 'default'
  return (
    <label className={cx('block', className)}>
      {label && <span className="mb-1.5 block text-[12px] text-ink">{label}</span>}
      <span className={cx('flex h-[46px] items-center gap-2 rounded-full bg-surface px-4 transition', ring(s))}>
        <input ref={ref} type={password && !show ? 'password' : p.type} className="min-w-0 flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-faint" {...p} />
        {clearable && p.value && <button type="button" aria-label="Clear" className="text-muted" onClick={() => p.onChange?.({ target: { value: '' } } as never)}><X size={18} /></button>}
        {password && <button type="button" aria-label={show ? 'Hide password' : 'Show password'} className="text-muted" onClick={() => setShow(!show)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>}
      </span>
      {error ? <span className="mt-1.5 block text-[12px] text-down">{error}</span> : hint ? <span className="mt-1.5 block text-[10px] text-muted">{hint}</span> : null}
    </label>
  )
}

/* Search: Search pairs, Search coin */
export function SearchField(p: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex h-10 items-center gap-2.5 rounded-full bg-surface px-4 ring-1 ring-transparent focus-within:ring-lime">
      <Search size={16} className="text-muted" />
      <input className="min-w-0 flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-muted" {...p} />
    </label>
  )
}

/* Select: Country / region, order type (Limit, Market) */
export function Select({ label, value, placeholder, size = 'md', open, onClick }: { label?: string; value?: string; placeholder?: string; size?: 'md' | 'sm'; open?: boolean; onClick?: () => void }) {
  return (
    <div>
      {label && <span className="mb-1.5 block text-[12px] text-ink">{label}</span>}
      <button type="button" onClick={onClick} aria-expanded={open}
        className={cx('flex w-full items-center justify-between rounded-full bg-surface text-left ring-1 transition', open ? 'ring-lime' : 'ring-transparent', size === 'md' ? 'h-[46px] px-4 text-[14px]' : 'h-10 rounded-[12px] px-3 text-[13px]')}>
        <span className={value ? 'text-ink' : 'text-muted'}>{value ?? placeholder}</span>
        <ChevronDown size={16} className={cx('text-muted transition', open && 'rotate-180')} />
      </button>
    </div>
  )
}

/* Amount card: Stake amount, I want to pay. Big number, unit, side action (Max or currency), hint line. */
export function AmountField({ label, value, unit, action, hint, error, state }: { label: string; value: string; unit?: string; action?: ReactNode; hint?: ReactNode; error?: string; state?: 'focus' }) {
  const s: State = error ? 'error' : state ?? 'default'
  return (
    <div className={cx('rounded-[20px] bg-surface px-4 py-3.5', ring(s))}>
      <div className="text-[12px] text-muted">{label}</div>
      <div className="mt-1 flex items-center justify-between gap-3">
        <div className="tnum flex items-baseline gap-2"><span className="text-[30px] font-medium leading-none">{value}</span>{unit && <span className="text-[15px] text-muted">{unit}</span>}</div>
        {action}
      </div>
      {error ? <div className="mt-2 flex items-center gap-1.5 text-[12px] text-down"><AlertCircle size={13} />{error}</div> : hint && <div className="mt-2 text-[11px] text-muted">{hint}</div>}
    </div>
  )
}

/* 25% · 50% · 75% · Max */
export function PercentChips({ value, onChange, options = ['25%', '50%', '75%', 'Max'] }: { value?: string; onChange?: (v: string) => void; options?: string[] }) {
  return (
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      {options.map((o) => (
        <button key={o} type="button" onClick={() => onChange?.(o)} aria-pressed={o === value}
          className={cx('h-7 rounded-full text-[12px] font-medium transition', o === value ? 'bg-ink text-bg' : 'bg-surface text-muted')}>{o}</button>
      ))}
    </div>
  )
}

/* Coin or account picker inside a swap card */
export function TokenSelect({ icon, label, onClick }: { icon?: ReactNode; label: string; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex h-10 items-center gap-2 rounded-full bg-elevated pr-3 pl-1.5 text-[15px] font-semibold">
      {icon}{label}<ChevronDown size={14} className="text-muted" />
    </button>
  )
}

/* One side of Conversion / Transfer: FROM or TO */
export function SwapSide({ side, available, picker, value, approx, error, onMax }: { side: 'From' | 'To'; available?: string; picker: ReactNode; value: string; approx?: boolean; error?: string; onMax?: () => void }) {
  return (
    <div className={cx('rounded-[20px] bg-surface px-4 py-3.5', error ? 'ring-1 ring-down' : '')}>
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-medium tracking-wide text-muted uppercase">{side}</span>
        {available && <span className="text-muted">{available}{onMax && <button type="button" onClick={onMax} className="ml-2 font-semibold text-lime">Max</button>}</span>}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        {picker}
        <span className={cx('tnum', approx ? 'text-[15px] text-muted' : 'text-[24px] font-medium', error && 'text-down')}>{approx ? `≈ ${value}` : value}</span>
      </div>
      {error && <div className="mt-2 flex items-center gap-1.5 text-[12px] text-down"><AlertCircle size={13} />{error}</div>}
    </div>
  )
}

export function SwapButton({ onClick }: { onClick?: () => void }) {
  return (
    <button type="button" aria-label="Swap" onClick={onClick} className="relative z-10 mx-auto -my-3 grid h-9 w-9 place-items-center rounded-full border-4 border-bg bg-elevated text-lime">
      <ArrowUpDown size={15} />
    </button>
  )
}

/* Compact trade field: label inside, unit right. Purchase price, Quantity, Order volume, Take profit */
export function TradeField({ label, value, unit, placeholder, state, suffixButton }: { label?: string; value?: string; unit?: string; placeholder?: string; state?: 'focus'; suffixButton?: ReactNode }) {
  return (
    <div className="flex gap-2">
      <div className={cx('flex h-10 min-w-0 flex-1 items-center justify-between rounded-[12px] bg-surface px-3', state === 'focus' ? 'ring-1 ring-lime' : '')}>
        <div className="min-w-0">
          {label && value && <div className="text-[9px] leading-none text-muted">{label}</div>}
          <div className={cx('tnum truncate text-[13px]', value ? 'text-ink' : 'text-muted')}>{value || placeholder || label}</div>
        </div>
        {unit && <span className="text-[11px] text-muted">{unit}</span>}
      </div>
      {suffixButton}
    </div>
  )
}

/* 6-digit code */
export function OtpInput({ value, length = 6, error }: { value: string; length?: number; error?: boolean }) {
  return (
    <div className="flex justify-center gap-2" role="group" aria-label="Code">
      {Array.from({ length }, (_, i) => {
        const ch = value[i], active = i === value.length
        return (
          <span key={i} className={cx('tnum grid h-14 w-12 place-items-center rounded-[12px] bg-surface text-[22px] font-medium ring-1', error ? 'ring-down' : active ? 'ring-lime' : 'ring-transparent')}>{ch}</span>
        )
      })}
    </div>
  )
}

/* Recipient address with copy, scan and address book */
export function AddressField({ label = 'Recipient address', value, highlighted }: { label?: string; value: string; highlighted?: boolean }) {
  return (
    <div className={cx('rounded-[20px] bg-surface px-4 py-3', highlighted && 'ring-2 ring-ink')}>
      <div className="text-[11px] text-muted">{label}</div>
      <div className="mt-1 flex items-start gap-3">
        <div className="min-w-0 flex-1 text-[14px] break-all">{value}</div>
        <span className="flex gap-2 pt-0.5 text-muted"><Copy size={16} /><ScanLine size={16} /></span>
      </div>
      <button type="button" className="mt-1.5 text-[12px] font-semibold text-lime">Address book</button>
    </div>
  )
}

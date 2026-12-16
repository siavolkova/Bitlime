import type { InputHTMLAttributes, ReactNode } from 'react'
import { fmt } from '../lib/data'
import { cx } from './ds/cx'
import { ChangePill } from './ds/badges'

export * from './ds'

// Coin marks exported from the Figma screens (public/coins/*.webp)
const MARKS = new Set(['btc', 'eth', 'sol', 'cat', 'tao', 'chess', 'tac', 'pump', 'dot', 'ordi', '0g', '1000cheems', 'ada', 'aave', 'a8', 'aabl', 'aal', 'aark', 'abbc', 'bnb', 'ton', 'usdt', 'usdc'])
export const iconFor = (sym: string) => (MARKS.has(sym.toLowerCase()) ? `./coins/${sym.toLowerCase()}.webp` : undefined)

/* App-level helpers built on the design system */

/* ---------- Coin icon ---------- */
export function CoinIcon({ sym, color, size = 36 }: { sym: string; color: string; size?: number }) {
  const src = iconFor(sym)
  if (src) return <img src={src} alt="" width={size} height={size} className="shrink-0 rounded-full" />
  return (
    <span className="grid shrink-0 place-items-center rounded-full font-bold" style={{ width: size, height: size, background: color, color: '#0C1020', fontSize: size * 0.36 }} aria-hidden>
      {sym.slice(0, sym.length > 3 ? 2 : 1)}
    </span>
  )
}

export const Change = ({ v, solid }: { v: number; solid?: boolean }) => <ChangePill v={v} solid={!!solid} />
export const RiskBadge = () => <span className="shrink-0 rounded-[5px] bg-risk/15 px-1.5 py-0.5 text-[10px] font-semibold whitespace-nowrap text-risk">High risk</span>

/* Edge-to-edge scrolling rows used inside screens (bleed past the 20px page margin) */
export function BleedChips<T extends string>({ value, options, onChange }: { value: T; options: T[]; onChange: (v: T) => void }) {
  return (
    <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
      {options.map((o) => (
        <button key={o} onClick={() => onChange(o)} aria-pressed={o === value}
          className={cx('h-9 shrink-0 rounded-full px-4 text-[15px] font-medium transition', o === value ? 'bg-ink text-bg' : 'bg-surface text-muted hover:text-ink')}>
          {o}
        </button>
      ))}
    </div>
  )
}

export function BleedTabs<T extends string>({ value, options, onChange }: { value: T; options: T[]; onChange: (v: T) => void }) {
  return (
    <div className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5">
      {options.map((o) => (
        <button key={o} onClick={() => onChange(o)} aria-pressed={o === value} className={cx('h-8 shrink-0 rounded-full px-3 text-[14px] font-medium transition', o === value ? 'bg-surface text-ink' : 'text-muted hover:text-ink')}>{o}</button>
      ))}
    </div>
  )
}

/* ---------- Field ---------- */
export function Field({ label, suffix, error, hint, ...p }: { label?: string; suffix?: ReactNode; error?: string; hint?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      {label && <span className="mb-2 block text-[13px] font-medium text-muted">{label}</span>}
      <span className={cx('flex h-14 items-center gap-2 rounded-[14px] bg-surface px-4 ring-1 transition focus-within:ring-lime', error ? 'ring-down' : 'ring-transparent')}>
        <input className="tnum h-full min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-faint" {...p} />
        {suffix && <span className="text-[14px] font-semibold text-muted">{suffix}</span>}
      </span>
      {error ? <span className="mt-2 block text-[13px] text-down">{error}</span> : hint ? <span className="mt-2 block text-[13px] text-muted">{hint}</span> : null}
    </label>
  )
}

void fmt
export { cx }

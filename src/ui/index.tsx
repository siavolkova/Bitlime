import { AnimatePresence, motion } from 'motion/react'
import { Check as CheckIcon, ChevronLeft, X } from 'lucide-react'
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'
import { candles as mkCandles, fmt, series } from '../lib/data'

// Coin marks exported from the Figma screens (public/coins/*.webp)
const MARKS = new Set(['btc', 'eth', 'sol', 'cat', 'tao', 'chess', 'tac', 'pump', 'dot', 'ordi', '0g', '1000cheems', 'ada', 'aave', 'a8', 'aabl', 'aal', 'aark', 'abbc', 'bnb', 'ton', 'usdt', 'usdc'])
const iconFor = (sym: string) => (MARKS.has(sym.toLowerCase()) ? `./coins/${sym.toLowerCase()}.webp` : undefined)

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/* ---------- Logo ---------- */
export function LogoMark({ size = 24 }: { size?: number }) {
  // Exported from the Figma header
  return <img src="./logo-mark.webp" alt="" width={size} height={size} className="shrink-0" />
}

/* ---------- Status bar ---------- */
export function StatusBar() {
  // Drawn only inside the desktop phone frame; on a real phone the system bar is there
  return (
    <div className="hidden h-[55px] shrink-0 items-center justify-between px-8 pt-1 text-[16px] font-semibold md:flex">
      <span className="tnum">9:41</span>
      <span className="flex items-center gap-1.5" aria-hidden>
        <svg width="18" height="11" viewBox="0 0 18 11"><g fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="6" rx="1" /><rect x="10" y="2.5" width="3" height="8.5" rx="1" /><rect x="15" y="0" width="3" height="11" rx="1" /></g></svg>
        <svg width="24" height="12" viewBox="0 0 24 12"><rect x=".5" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".45" /><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" /><rect x="22.5" y="4" width="1.5" height="4" rx=".75" fill="currentColor" opacity=".45" /></svg>
      </span>
    </div>
  )
}

/* ---------- Top bar ---------- */
export function TopBar({ title, onBack, right, left }: { title?: ReactNode; onBack?: () => void; right?: ReactNode; left?: ReactNode }) {
  return (
    <div className="relative flex h-14 shrink-0 items-center justify-between px-5">
      <div className="flex w-20 items-center">{onBack ? <IconButton label="Back" onClick={onBack}><ChevronLeft size={20} /></IconButton> : left}</div>
      <div className="absolute left-1/2 -translate-x-1/2 text-[17px] font-semibold whitespace-nowrap">{title}</div>
      <div className="flex w-20 items-center justify-end gap-2">{right}</div>
    </div>
  )
}

export function IconButton({ label, children, className, ...p }: { label: string } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button aria-label={label} className={cx('grid h-10 w-10 place-items-center rounded-full bg-surface text-ink transition hover:bg-elevated active:scale-95', className)} {...p}>
      {children}
    </button>
  )
}

/* ---------- Button ---------- */
type BtnProps = { variant?: 'primary' | 'secondary' | 'ghost'; size?: 'lg' | 'md' | 'sm'; block?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>
export function Button({ variant = 'primary', size = 'lg', block, className, children, ...p }: BtnProps) {
  return (
    <button
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition active:scale-[.98] disabled:opacity-40 disabled:active:scale-100',
        size === 'lg' && 'h-[52px] px-6 text-[17px]',
        size === 'md' && 'h-11 px-5 text-[15px]',
        size === 'sm' && 'h-8 px-3.5 text-[13px]',
        variant === 'primary' && 'bg-lime text-bg hover:brightness-105',
        variant === 'secondary' && 'bg-surface text-ink hover:bg-elevated',
        variant === 'ghost' && 'bg-transparent text-muted hover:text-ink',
        block && 'w-full',
        className,
      )}
      {...p}
    >
      {children}
    </button>
  )
}

/* ---------- Card ---------- */
export function Card({ children, className, ...p }: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('rounded-[24px] bg-surface', className)} {...p}>{children}</div>
}

/* ---------- Segmented / chips ---------- */
export function Segmented<T extends string>({ value, options, onChange, size = 'md', tone = 'light', className }: { value: T; options: { v: T; label: ReactNode }[]; onChange: (v: T) => void; size?: 'md' | 'sm'; tone?: 'light' | 'dark'; className?: string }) {
  return (
    <div role="tablist" className={cx('flex gap-1 rounded-full bg-surface p-1', className)}>
      {options.map((o) => (
        <button key={o.v} role="tab" aria-selected={o.v === value} onClick={() => onChange(o.v)}
          className={cx('flex-1 rounded-full font-medium transition whitespace-nowrap', size === 'md' ? 'h-10 px-3 text-[15px]' : 'h-8 px-3 text-[13px]',
            o.v === value ? (tone === 'light' ? 'bg-ink text-bg' : 'bg-elevated text-ink') : 'text-muted hover:text-ink')}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Chips<T extends string>({ value, options, onChange }: { value: T; options: T[]; onChange: (v: T) => void }) {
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

export function TextTabs<T extends string>({ value, options, onChange }: { value: T; options: T[]; onChange: (v: T) => void }) {
  return (
    <div className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5">
      {options.map((o) => (
        <button key={o} onClick={() => onChange(o)} aria-pressed={o === value} className={cx('h-8 shrink-0 rounded-full px-3 text-[14px] font-medium transition', o === value ? 'bg-surface text-ink' : 'text-muted hover:text-ink')}>{o}</button>
      ))}
    </div>
  )
}

/* ---------- Coin icon (letter mark, no brand logos) ---------- */
export function CoinIcon({ sym, color, size = 36 }: { sym: string; color: string; size?: number }) {
  const src = iconFor(sym)
  if (src) return <img src={src} alt="" width={size} height={size} className="shrink-0 rounded-full" />
  return (
    <span className="grid shrink-0 place-items-center rounded-full font-bold" style={{ width: size, height: size, background: color, color: '#0C1020', fontSize: size * 0.36 }} aria-hidden>
      {sym.slice(0, sym.length > 3 ? 2 : 1)}
    </span>
  )
}

/* ---------- Change pill ---------- */
export function Change({ v, solid }: { v: number; solid?: boolean }) {
  const up = v >= 0
  return (
    <span className={cx('tnum inline-flex items-center justify-center text-[13px] font-semibold', solid ? cx('h-8 w-[78px] rounded-lg', up ? 'bg-[#2B3F2A] text-up' : 'bg-[#4A2A26] text-down') : up ? 'text-up' : 'text-down')}>
      {up ? '+' : ''}{fmt(v, 2)}%
    </span>
  )
}

export function RiskBadge() {
  return <span className="shrink-0 rounded-md bg-risk/15 px-1.5 py-0.5 text-[10px] font-semibold whitespace-nowrap text-risk">High risk</span>
}

/* ---------- Check circle ---------- */
export function CheckCircle({ on }: { on: boolean }) {
  return (
    <span className={cx('grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full border-2 transition', on ? 'border-lime bg-lime text-bg' : 'border-muted/70')}>
      {on && <CheckIcon size={14} strokeWidth={3} />}
    </span>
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
export function Tip({ step, title, children, onNext, onSkip, next = 'Next' }: { step?: string; title: string; children: ReactNode; onNext: () => void; onSkip?: () => void; next?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-ink p-4 text-bg shadow-2xl">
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

/* ---------- Tab bar (floating capsule) ---------- */
// Filled tab icons, drawn after the Figma tab bar
const I = {
  home: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><path d="M3 9.2 10 3l7 6.2V17a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1z" fill="currentColor" /></svg>,
  markets: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><rect x="3" y="10" width="4" height="7" rx="1" fill="currentColor" /><rect x="8" y="5" width="4" height="12" rx="1" fill="currentColor" /><rect x="13" y="8" width="4" height="9" rx="1" fill="currentColor" /></svg>,
  trade: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><circle cx="10" cy="10" r="8" fill="currentColor" /><path d="M6 8.3h7.5l-2-2M14 11.7H6.5l2 2" stroke="var(--tab-bg)" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  earn: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><circle cx="10" cy="10" r="8" fill="currentColor" /><path d="m5.5 12.5 3-3 2 2 4-4.2M11.5 7.3h3v3" stroke="var(--tab-bg)" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  assets: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5V7H5.5a.5.5 0 0 0 0 1H17a1 1 0 0 1 1 1v6.5a1.5 1.5 0 0 1-1.5 1.5h-11A2.5 2.5 0 0 1 3 14.5z" fill="currentColor" /><circle cx="14.2" cy="12.4" r="1.2" fill="var(--tab-bg)" /></svg>,
}
const TABS = [
  { id: 'home', label: 'Main', Icon: I.home },
  { id: 'markets', label: 'Markets', Icon: I.markets },
  { id: 'trade', label: 'Trade', Icon: I.trade },
  { id: 'earn', label: 'Earn', Icon: I.earn },
  { id: 'assets', label: 'Assets', Icon: I.assets },
] as const
export function TabBar({ active, onChange }: { active: string; onChange: (t: (typeof TABS)[number]['id']) => void }) {
  return (
    <nav aria-label="Main" className="absolute inset-x-5 bottom-[29px] z-30 flex h-16 items-center justify-between rounded-full bg-elevated/95 p-[7px] shadow-[0_12px_40px_rgba(0,0,0,.45)] backdrop-blur">
      {TABS.map(({ id, label, Icon }) => {
        const on = active === id
        return (
          <button key={id} onClick={() => onChange(id)} aria-current={on ? 'page' : undefined} aria-label={label} style={{ ['--tab-bg' as string]: on ? '#EEF2FF' : '#212C4D' }}
            className={cx('flex h-[50px] items-center justify-center gap-2 rounded-full transition', on ? 'bg-ink px-5 text-bg' : 'w-12 text-muted hover:text-ink')}>
            <Icon />
            {on && <span className="text-[14px] font-semibold">{label}</span>}
          </button>
        )
      })}
    </nav>
  )
}

/* ---------- Charts ---------- */
export function Sparkline({ seed, up, w = 140, h = 48 }: { seed: string; up: boolean; w?: number; h?: number }) {
  const d = series(seed, 32, up ? 1 : -1)
  const mn = Math.min(...d), mx = Math.max(...d)
  const pts = d.map((v, i) => [(i / (d.length - 1)) * w, h - ((v - mn) / (mx - mn || 1)) * (h - 4) - 2])
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('')
  const col = up ? 'var(--color-up)' : 'var(--color-down)'
  const id = `g${seed}${up}`
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden>
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={col} stopOpacity=".35" /><stop offset="1" stopColor={col} stopOpacity="0" /></linearGradient></defs>
      <path d={`${line}L${w},${h}L0,${h}Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={col} strokeWidth="1.6" />
    </svg>
  )
}

export function Candles({ seed, w = 342, h = 200 }: { seed: string; w?: number; h?: number }) {
  const cs = mkCandles(seed, 36)
  const mn = Math.min(...cs.map((c) => c.lo)), mx = Math.max(...cs.map((c) => c.hi))
  const y = (v: number) => h - ((v - mn) / (mx - mn)) * (h - 10) - 5
  const bw = w / cs.length
  const ma = cs.map((_, i) => cs.slice(Math.max(0, i - 6), i + 1).reduce((t, c) => t + c.c, 0) / Math.min(i + 1, 7))
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Price chart">
      {[0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="var(--color-line)" strokeDasharray="2 4" />)}
      {cs.map((c, i) => {
        const up = c.c >= c.o, x = i * bw + bw / 2, col = up ? 'var(--color-up)' : 'var(--color-down)'
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={y(c.hi)} y2={y(c.lo)} stroke={col} />
            <rect x={x - bw * 0.32} width={bw * 0.64} y={y(Math.max(c.o, c.c))} height={Math.max(1.5, Math.abs(y(c.o) - y(c.c)))} fill={col} rx="1" />
          </g>
        )
      })}
      <path d={ma.map((v, i) => `${i ? 'L' : 'M'}${(i * bw + bw / 2).toFixed(1)},${y(v).toFixed(1)}`).join('')} fill="none" stroke="var(--color-lime)" strokeWidth="1.4" />
    </svg>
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

export { cx }

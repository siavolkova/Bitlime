import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { cx } from './cx'

/* Badge, every tone found in the screens:
   neutral   Done, Standard, Spot account chips          elevated fill, muted text
   lime      Start, Recommended, Verified, Low fee, 1 of 4, Max, DEMO (solid)
   up/down   price change, Active / Activating status
   risk      High risk
   Sizes: sm 18px (inside rows), md 22px (cards). DEMO is the only solid one. */

export type BadgeTone = 'neutral' | 'lime' | 'up' | 'down' | 'risk' | 'warn'
const T: Record<BadgeTone, string> = {
  neutral: 'bg-elevated text-muted',
  lime: 'bg-lime/15 text-lime',
  up: 'bg-up/15 text-up',
  down: 'bg-down/15 text-down',
  risk: 'bg-risk/15 text-risk',
  warn: 'bg-[#F2A93B]/15 text-[#F2A93B]',
}

export function Badge({ tone = 'neutral', size = 'md', solid, icon, shape = 'pill', children }: { tone?: BadgeTone; size?: 'sm' | 'md'; solid?: boolean; icon?: 'check' | ReactNode; shape?: 'pill' | 'tag'; children: ReactNode }) {
  return (
    <span className={cx('inline-flex shrink-0 items-center gap-1 font-semibold whitespace-nowrap',
      size === 'sm' ? 'h-[18px] px-1.5 text-[10px]' : 'h-[22px] px-2.5 text-[12px]',
      shape === 'pill' ? 'rounded-full' : 'rounded-[5px]',
      solid ? 'bg-lime text-bg' : T[tone])}>
      {icon === 'check' ? <Check size={size === 'sm' ? 10 : 12} strokeWidth={3} /> : icon}
      {children}
    </span>
  )
}

/* Price change. solid = the pill in market rows (78×32), plain = coloured text under a price */
export function ChangePill({ v, solid = true, decimals = 2 }: { v: number; solid?: boolean; decimals?: number }) {
  const up = v >= 0
  const txt = `${up ? '+' : ''}${v.toFixed(decimals)}%`
  if (!solid) return <span className={cx('tnum text-[12px] font-semibold', up ? 'text-up' : 'text-down')}>{txt}</span>
  return <span className={cx('tnum inline-flex h-8 w-[78px] shrink-0 items-center justify-center rounded-lg text-[13px] font-semibold', up ? 'bg-up/15 text-up' : 'bg-down/15 text-down')}>{txt}</span>
}

/* Small arrow gain chip under the balance: ▲ 3.20% */
export function GainChip({ v }: { v: number }) {
  const up = v >= 0
  return (
    <span className={cx('tnum inline-flex h-5 items-center gap-1 rounded-md px-1.5 text-[12px] font-semibold', up ? 'bg-up/20 text-up' : 'bg-down/20 text-down')}>
      <svg width="8" height="7" viewBox="0 0 8 7" aria-hidden className={up ? '' : 'rotate-180'}><path d="M4 0l4 7H0z" fill="currentColor" /></svg>
      {Math.abs(v).toFixed(2)}%
    </span>
  )
}

/* Status dot + label, as in the staking timeline */
export function StatusDot({ tone, children }: { tone: 'up' | 'warn' | 'off'; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px]">
      <span className={cx('h-2.5 w-2.5 rounded-full', tone === 'up' && 'bg-up', tone === 'warn' && 'bg-[#F2A93B]', tone === 'off' && 'border border-muted')} />
      {children}
    </span>
  )
}

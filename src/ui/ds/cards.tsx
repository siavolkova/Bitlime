import { ChartLine, ChartPie, ChevronRight, Eye, EyeOff, Lock, Play, Sparkles, User } from 'lucide-react'
import type { ReactNode } from 'react'
import { Badge, ChangePill, GainChip } from './badges'
import { Button, Chevron } from './buttons'
import { CheckCircle, type CheckState } from './selection'
import { AreaChart, Donut, Sparkline } from './charts'
import { cx } from './cx'

/* ---------- Surfaces ---------- */
export function Card({ children, className, ...p }: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('rounded-[24px] bg-surface', className)} {...p}>{children}</div>
}

/* Section header: "Markets", "News  July 18, 2026", "Learn the basics  All lessons" */
export function SectionHeader({ title, aside, size = 'md' }: { title: string; aside?: ReactNode; size?: 'lg' | 'md' }) {
  return (
    <div className="flex items-end justify-between">
      <h2 className={cx('font-medium tracking-[-0.02em]', size === 'lg' ? 'text-[24px]' : 'text-[20px]')}>{title}</h2>
      {aside && <div className="text-[12px] text-muted">{aside}</div>}
    </div>
  )
}

/* Key / value list: confirmations, credited details, staking rewards */
export function DetailRows({ rows, className }: { rows: { k: ReactNode; v: ReactNode; tone?: 'lime' | 'up' | 'down' }[]; className?: string }) {
  return (
    <div className={cx('space-y-2.5 rounded-[20px] bg-surface p-4 text-[13px]', className)}>
      {rows.map((r, i) => (
        <div key={i} className="flex items-center justify-between gap-3">
          <span className="text-muted">{r.k}</span>
          <span className={cx('tnum text-right', r.tone === 'lime' && 'text-lime', r.tone === 'up' && 'text-up', r.tone === 'down' && 'text-down')}>{r.v}</span>
        </div>
      ))}
    </div>
  )
}

/* Menu list row: Verification ✓, Language English ›, Spot 10,214.37 $ › */
export function ListRow({ label, sub, value, icon, chevron = true, danger, onClick }: { label: ReactNode; sub?: ReactNode; value?: ReactNode; icon?: ReactNode; chevron?: boolean; danger?: boolean; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex min-h-12 w-full items-center gap-3 py-2.5 text-left transition active:opacity-70">
      {icon}
      <span className="min-w-0 flex-1">
        <span className={cx('block text-[14px]', danger && 'text-down')}>{label}</span>
        {sub && <span className="block text-[11px] text-muted">{sub}</span>}
      </span>
      {value && <span className="tnum text-[13px] text-muted">{value}</span>}
      {chevron && <ChevronRight size={14} className="text-muted" />}
    </button>
  )
}

/* ---------- Balance card ---------- */
export type BalanceVariant = 'guest' | 'home' | 'assets' | 'chart' | 'distribution' | 'hidden'
export function BalanceCard({ variant = 'home', amount = '13,453', cents = '', change = 3.2, onPrimary }: { variant?: BalanceVariant; amount?: string; cents?: string; change?: number; onPrimary?: () => void }) {
  const hidden = variant === 'hidden', guest = variant === 'guest'
  const big = variant === 'home' || guest
  return (
    <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(160deg,#2A3563_0%,#1E2545_60%,#1A2140_100%)] p-5 shadow-[0_20px_50px_rgba(0,0,0,.35)]">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[13px] text-muted">Overall balance {guest ? <Lock size={12} /> : hidden ? <EyeOff size={13} /> : <Eye size={13} />}</span>
        {variant === 'chart' || variant === 'distribution' || variant === 'hidden' || variant === 'assets'
          ? <span className="flex gap-2"><span className={cx('grid h-7 w-7 place-items-center rounded-full', variant === 'chart' ? 'bg-ink text-bg' : 'bg-bg/40')}><ChartLine size={14} /></span><span className={cx('grid h-7 w-7 place-items-center rounded-full', variant !== 'chart' ? 'bg-ink text-bg' : 'bg-bg/40')}><ChartPie size={14} /></span></span>
          : <span className="rounded-full bg-bg/40 px-2.5 py-1 text-[12px]">USD{!guest && ' ▾'}</span>}
      </div>
      <div className={cx('tnum mt-3 flex items-baseline gap-1.5 font-medium tracking-[-0.03em]', big ? 'text-[50px] leading-none' : 'text-[38px] leading-none', guest && 'blur-[6px] select-none')}>
        {hidden ? <span className="tracking-[.2em]">•••••••</span> : <>{amount}{cents && <span>{cents}</span>}</>}
        <span className="text-[22px] text-muted">$</span>{!big && <span className="ml-1 self-center rounded-full bg-bg/40 px-2 py-0.5 text-[11px] font-normal tracking-normal text-ink">USD ▾</span>}
      </div>
      {guest ? (
        <>
          <div className="mt-4 flex items-center gap-3 rounded-[14px] bg-bg/40 p-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-lime text-bg"><Sparkles size={15} /></span>
            <span><span className="block text-[14px] font-semibold">Up to 1,000 USDT in rewards</span><span className="block text-[11px] text-muted">Sign up and verify · conditions apply</span></span>
          </div>
          <Button block className="mt-4" onClick={onPrimary}>Registration</Button>
          <button type="button" className="mx-auto mt-3 flex items-center gap-2 text-[14px] font-medium"><Play size={12} fill="currentColor" />or try Demo trading</button>
        </>
      ) : (
        <>
          <div className="mt-3 flex items-center gap-2 text-[12px] text-muted">{hidden ? <span className="rounded-md bg-up/20 px-1.5 text-up">•••••</span> : <GainChip v={change} />}past 24 hours{!big && ' ›'}</div>
          {variant === 'chart' && <div className="mt-3"><AreaChart seed="bal" h={90} /></div>}
          {(variant === 'distribution' || variant === 'hidden') && (
            <div className="mt-3 flex items-center gap-4">
              <Donut size={92} parts={[75.93, 24.07, 0.01, 0.01, 0.01]} />
              <div className="flex-1 space-y-1 text-[10px]">{['Spot account', 'Earn', 'Margin', 'Funding', 'Other'].map((l, i) => <div key={l} className="flex justify-between"><span className="flex items-center gap-1.5 text-muted"><span className="h-1.5 w-1.5 rounded-full" style={{ background: DONUT[i] }} />{l}</span><span>{hidden ? '•••••' : ['75.93%', '24.07%', '‹0.01%', '‹0.01%', '‹0.01%'][i]}</span></div>)}</div>
            </div>
          )}
          {big
            ? <Button block className="mt-4" onClick={onPrimary}>Buy / enter / P2P</Button>
            : <div className="mt-4 flex gap-2"><Button size="md" className="flex-1">Deposit</Button><Button size="md" variant="dim" className="flex-1">Send</Button><Button size="md" variant="dim" className="flex-1">Transfer</Button></div>}
        </>
      )}
    </div>
  )
}
export const DONUT = ['#D5F24D', '#7B83F0', '#F2A93B', '#4FC3F7', '#8C93AE']

/* ---------- Market data ---------- */
export function CoinMark({ src, size = 36, letter, color = '#26A17B' }: { src?: string; size?: number; letter?: string; color?: string }) {
  if (src) return <img src={src} alt="" width={size} height={size} className="shrink-0 rounded-full" />
  return <span className="grid shrink-0 place-items-center rounded-full font-bold text-bg" style={{ width: size, height: size, background: color, fontSize: size * 0.4 }}>{letter}</span>
}

/* Market row: BTC / USDT · Vol · price · change pill. Any part can be switched off. */
export function PairRow({ icon, base, quote = 'USDT', volume, price, change, showChange = true, risk, onClick }: { icon: ReactNode; base: string; quote?: string; volume?: string; price: string; change: number; showChange?: boolean; risk?: boolean; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex h-[63px] w-full items-center gap-3 text-left transition active:opacity-70">
      {icon}
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[15px] font-semibold whitespace-nowrap">{base}{risk && <Badge tone="risk" size="sm" shape="tag">High risk</Badge>}<span className="text-[12px] font-normal text-muted">/ {quote}</span></span>
        {volume && <span className="block text-[12px] text-muted">Vol {volume} {quote}</span>}
      </span>
      <span className="tnum text-[15px] font-medium">{price}</span>
      {showChange && <ChangePill v={change} />}
    </button>
  )
}

/* Starter pair: the whole row is a check; selected gets a lime outline */
export function SelectPairRow({ icon, base, quote = 'USDT', price, change, selected, risk, onToggle }: { icon: ReactNode; base: string; quote?: string; price: string; change: number; selected: boolean; risk?: boolean; onToggle?: () => void }) {
  return (
    <button type="button" role="checkbox" aria-checked={selected} onClick={onToggle}
      className={cx('flex h-[56px] w-full items-center gap-3 rounded-full border px-2 pr-3 text-left transition', selected ? 'border-lime/50 bg-surface' : 'border-white/10 bg-surface')}>
      {icon}
      <span className="min-w-0 flex-1 truncate text-[15px] font-semibold">{base}{risk && <span className="mx-1.5 align-middle"><Badge tone="risk" size="sm" shape="tag">High risk</Badge></span>}<span className="text-[12px] font-normal text-muted"> / {quote}</span></span>
      <span className="text-right"><span className="tnum block text-[15px] font-medium">{price}</span><ChangePill v={change} solid={false} /></span>
      <CheckCircle state={selected ? 'checked' : 'unchecked'} />
    </button>
  )
}

/* Coin card with an area chart: BTC, ETH on Home */
export function CoinCard({ sym, name, icon, price, change, seed }: { sym: string; name: string; icon?: ReactNode; price: string; change: number; seed?: string }) {
  const up = change >= 0
  return (
    <div className="relative h-[150px] w-[208px] shrink-0 overflow-hidden rounded-[20px] bg-surface">
      <div className="relative z-10 flex items-start justify-between p-3.5">
        <div><div className="text-[15px] font-medium">{sym}</div><div className="text-[10px] text-muted">{name}</div></div>{icon}
      </div>
      <div className="relative z-10 -mt-2 px-3.5"><div className="tnum text-[18px] text-muted">{price} $</div><ChangePill v={change} solid={false} /></div>
      <div className="absolute inset-x-0 bottom-0"><Sparkline seed={seed ?? sym} up={up} w={208} h={70} tone="soft" /></div>
    </div>
  )
}

/* Popular coin tile on the Data tab: no chart */
export function CoinTile({ sym, icon, price, change }: { sym: string; icon?: ReactNode; price: string; change: number }) {
  return (
    <div className="rounded-[16px] bg-surface p-3">
      <div className="flex items-center justify-between text-[13px] font-semibold">{sym}{icon}</div>
      <div className="tnum mt-3 text-[13px]">{price}</div>
      <ChangePill v={change} solid={false} />
    </div>
  )
}

/* ---------- News ---------- */
export function NewsCard({ img, title, onClick }: { img: string; title: string; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center gap-3 rounded-[20px] bg-surface p-2.5 text-left transition active:opacity-80">
      <img src={img} alt="" className="h-[62px] w-[62px] shrink-0 rounded-[12px] object-cover" />
      <span className="min-w-0"><span className="line-clamp-2 block text-[14px] leading-snug">{title}</span><span className="mt-0.5 block text-[11px] text-muted"><span className="inline-flex items-center gap-0.5">More details<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg></span></span></span>
    </button>
  )
}

export function NewsTicker({ text, date }: { text: string; date: string }) {
  return (
    <div className="flex h-9 items-center gap-2 rounded-full bg-surface pr-3 pl-1.5 text-[12px]">
      <Badge tone="neutral" size="sm" icon={<span className="h-2.5 w-2.5 rounded-[2px] bg-lime" />}>News</Badge>
      <span className="min-w-0 flex-1 truncate">{text}</span>
      <span className="text-[10px] text-muted">{date}</span>
    </div>
  )
}

/* ---------- Learning ---------- */
export function LessonCard({ title, minutes, status, icon }: { title: string; minutes: number; status: 'start' | 'done' | 'progress'; icon?: ReactNode }) {
  return (
    <div className="flex h-[150px] w-[210px] shrink-0 flex-col rounded-[20px] bg-surface p-4">
      <span className={cx('grid h-9 w-9 place-items-center rounded-full bg-elevated', status === 'done' ? 'text-muted' : 'text-lime')}>{icon ?? <Cap />}</span>
      <div className="mt-auto text-[15px] leading-snug font-medium">{title}</div>
      <div className="mt-2 flex items-center gap-2 text-[12px] text-muted">{minutes} min
        {status === 'done' && <Badge tone="neutral">Done</Badge>}{status === 'start' && <Badge tone="lime">Start</Badge>}{status === 'progress' && <Badge tone="lime">In progress</Badge>}
      </div>
    </div>
  )
}
export const Cap = () => <svg width="16" height="14" viewBox="0 0 16 14" aria-hidden><path d="M8 0 0 4l8 4 6-3v4h1.5V4zM3 7.2V10c0 1.4 2.2 3 5 3s5-1.6 5-3V7.2L8 9.7z" fill="currentColor" /></svg>

/* First-steps checklist item: done / current (with Start) / next / locked */
export function ChecklistItem({ title, sub, state, action }: { title: string; sub: string; state: 'done' | 'current' | 'next' | 'locked'; action?: ReactNode }) {
  const c: CheckState = state === 'done' ? 'checked' : state === 'current' ? 'current' : state === 'locked' ? 'locked' : 'unchecked'
  return (
    <div className="flex items-center gap-3 border-b border-white/[.07] py-3 last:border-0">
      <CheckCircle state={c} size={24} />
      <div className="min-w-0 flex-1">
        <div className={cx('text-[14px] font-medium', (state === 'done' || state === 'locked') ? 'text-muted' : 'text-ink')}>{title}</div>
        <div className="text-[11px] text-muted">{sub}</div>
      </div>
      {state === 'current' && (action ?? <Button size="sm">Start</Button>)}
      {state === 'next' && <Chevron className="text-muted" />}
      {state === 'locked' && <Lock size={14} className="text-muted" />}
    </div>
  )
}

/* Round quick action: Education, Bonus, Wallet, Earn, More */
export function QuickAction({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <button type="button" className="flex w-[62px] flex-col items-center gap-2 text-[12px] transition active:scale-95">
      <span className="grid h-[56px] w-[56px] place-items-center rounded-full bg-surface text-lime">{icon}</span>{label}
    </button>
  )
}

/* ---------- Banners ---------- */
export function Banner({ tone = 'surface', icon, title, text, action, link }: { tone?: 'surface' | 'lime' | 'outline'; icon?: ReactNode; title: string; text?: ReactNode; action?: ReactNode; link?: string }) {
  return (
    <div className={cx('flex items-center gap-3 rounded-[20px] p-4', tone === 'surface' && 'bg-surface', tone === 'lime' && 'border border-lime/40 bg-lime/[.06]', tone === 'outline' && 'border-2 border-ink bg-bg')}>
      {icon && <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime text-bg">{icon}</span>}
      <div className="min-w-0 flex-1">
        <div className="text-[14px] font-semibold">{title}</div>
        {text && <div className="mt-0.5 text-[12px] leading-snug text-muted">{text}</div>}
        {link && <div className="mt-1.5 text-[12px] font-semibold text-lime">{link}</div>}
      </div>
      {action}
    </div>
  )
}

/* ---------- Trading ---------- */
export function SellerCard({ name, rate, limit, stats, methods, side = 'Buy' }: { name: string; rate: string; limit: string; stats: string; methods: string[]; side?: 'Buy' | 'Sell' }) {
  return (
    <div className="rounded-[20px] bg-surface p-4">
      <div className="flex items-center gap-2 text-[14px] font-medium"><User size={14} className="text-muted" />{name}<Badge tone="lime" size="sm">Verified</Badge><span className="ml-auto text-[10px] text-muted">{stats}</span></div>
      <div className="mt-2 flex items-center justify-between">
        <div><div className="tnum text-[20px] font-medium">{rate}</div><div className="text-[10px] text-muted">Limit {limit}</div></div>
        <Button size="sm" variant={side === 'Buy' ? 'primary' : 'sell'}>{side}</Button>
      </div>
      <div className="mt-2.5 flex gap-1.5">{methods.map((m) => <Badge key={m} tone="neutral" size="md">{m}</Badge>)}</div>
    </div>
  )
}

export function OrderCard({ pair, type, time, filled, rows, icon }: { pair: string; type: string; time: string; filled: number; rows: [string, string][]; icon?: ReactNode }) {
  return (
    <div className="rounded-[20px] bg-surface p-4">
      <div className="flex items-start gap-2.5">
        {icon}
        <div className="flex-1"><div className="flex items-center gap-1.5 text-[14px] font-semibold">{pair}<Badge tone="lime" size="sm">{type}</Badge></div><div className="text-[10px] text-muted">{time}</div></div>
        <Button size="xs" variant="tonal">Cancel</Button>
      </div>
      <div className="mt-2 flex items-center justify-end gap-2 text-[10px] text-muted">Filled {filled}%</div>
      <div className="mt-2 space-y-1.5 text-[12px]">{rows.map(([k, v]) => <div key={k} className="flex justify-between"><span className="text-muted">{k}</span><span className="tnum">{v}</span></div>)}</div>
    </div>
  )
}

export function NetworkCard({ name, conf, min, arrival, recommended, onClick }: { name: string; conf: number; min: string; arrival: string; recommended?: boolean; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="w-full rounded-[16px] bg-elevated/60 p-3.5 text-left transition active:bg-elevated">
      <div className="flex items-center gap-2 text-[14px] font-medium">{name}{recommended && <Badge tone="lime" size="sm">Recommended</Badge>}<ChevronRight size={14} className="ml-auto text-muted" /></div>
      <div className="mt-2 grid grid-cols-3 text-[10px]"><span className="text-muted">Confirmations<br /><span className="text-ink">{conf}</span></span><span className="text-muted">Min. deposit<br /><span className="text-ink">›{min}</span></span><span className="text-muted">Arrival<br /><span className="text-ink">≈ {arrival}</span></span></div>
    </button>
  )
}

/* ---------- Earn ---------- */
export function StakeRow({ icon, sym, name, apr, unstake }: { icon?: ReactNode; sym: string; name: string; apr: number; unstake: string }) {
  return (
    <button type="button" className="flex w-full items-center gap-3 py-2.5 text-left transition active:opacity-70">
      {icon}
      <span className="flex-1"><span className="block text-[14px] font-medium">{sym} · {name}</span><span className="block text-[11px] text-muted">Unstake {unstake}</span></span>
      <span className="text-right"><span className="block text-[15px] font-semibold text-up">{apr}%</span><span className="block text-[10px] text-muted">APR</span></span>
      <ChevronRight size={14} className="text-muted" />
    </button>
  )
}

export function PositionRow({ icon, amount, sub, status }: { icon?: ReactNode; amount: string; sub: string; status: 'active' | 'activating' }) {
  return (
    <div className="flex items-center gap-3 rounded-[16px] bg-surface p-3">
      {icon}
      <span className="flex-1"><span className="block text-[14px] font-medium">{amount}</span><span className="block text-[11px] text-muted">{sub}</span></span>
      {status === 'active' ? <Badge tone="up" size="sm">Active</Badge> : <Badge tone="warn" size="sm">Activating</Badge>}
    </div>
  )
}

/* Asset row on the Cryptocurrency tab */
export function AssetCard({ icon, sym, name, amount, usd, pnl, avg }: { icon?: ReactNode; sym: string; name: string; amount: string; usd: string; pnl: string; avg: string }) {
  return (
    <div className="rounded-[20px] bg-surface p-4">
      <div className="flex items-center gap-3">{icon}<span className="flex-1"><span className="block text-[15px] font-semibold">{sym}</span><span className="block text-[11px] text-muted">{name}</span></span><span className="text-right"><span className="tnum block text-[15px]">{amount}</span><span className="tnum block text-[11px] text-muted">{usd}</span></span></div>
      <div className="mt-3 space-y-1.5 text-[12px]"><div className="flex justify-between"><span className="text-muted">PnL for today</span><span className="tnum text-up">{pnl}</span></div><div className="flex justify-between"><span className="text-muted">Average price</span><span className="tnum">{avg}</span></div></div>
      <div className="mt-3 flex gap-2"><Button size="sm" variant="tonal" className="flex-1">Earn</Button><Button size="sm" variant="tonal" className="flex-1">Trade</Button></div>
    </div>
  )
}

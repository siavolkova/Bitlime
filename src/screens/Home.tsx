import { ChevronRight, GraduationCap, Gift, LayoutGrid, Lock, Newspaper, Search, Sparkles, User, Wallet, TrendingUp, Eye, EyeOff, PlayCircle, Triangle } from 'lucide-react'
import { useState } from 'react'
import { coin, COINS, fmt, fmtPrice, STARTER } from '../lib/data'
import { spotUsd, useStore } from '../lib/store'
import { Button, Card, Change, Chips, CheckCircle, CoinIcon, IconButton, LogoMark, RiskBadge, Segmented, cx } from '../ui'

function Header() {
  return (
    <div className="flex h-16 items-center justify-between px-5">
      <IconButton label="Profile"><User size={18} fill="currentColor" /></IconButton>
      <div className="flex items-center gap-2 text-[22px] font-semibold tracking-tight"><LogoMark size={26} />Bitlime</div>
      <div className="flex gap-2"><IconButton label="Search"><Search size={18} strokeWidth={2.6} /></IconButton><IconButton label="Menu"><LayoutGrid size={17} fill="currentColor" /></IconButton></div>
    </div>
  )
}

const BALANCE = 'rounded-[24px] bg-gradient-to-br from-[#2A3563] to-[#1C2447] ring-1 ring-white/10'

export function Home() {
  const { s } = useStore()
  return s.stage === 'guest' ? <GuestHome /> : <UserHome />
}

/* ---------- Before sign-up: account preview with a locked balance ---------- */
function GuestHome() {
  const { s, d } = useStore()
  const [tab, setTab] = useState<'Favorites' | 'Popular' | 'New' | 'Active coins'>('Favorites')
  const [mkt, setMkt] = useState<'spot' | 'deriv'>('spot')
  const [picked, setPicked] = useState<string[]>(s.favorites)
  const list = tab === 'Favorites' ? STARTER : tab === 'Popular' ? ['BTC', 'ETH', 'SOL', 'CAT', 'TAO', 'PUMP'] : tab === 'New' ? ['0G', 'ORDI', 'TAC'] : ['BTC', 'ETH', 'SOL', 'TON']
  return (
    <div className="pb-32">
      <Header />
      <div className="px-5">
        <div className={cx(BALANCE, 'p-5')}>
          <div className="flex items-center justify-between text-[13px] text-muted"><span className="flex items-center gap-1.5">Overall balance <Lock size={13} fill="currentColor" /></span><span className="rounded-full bg-white/8 px-2.5 py-1 text-[12px] font-medium text-ink">USD</span></div>
          <div className="tnum mt-3 text-[40px] leading-none font-semibold text-ink/80 blur-[5px] select-none" aria-label="Balance locked until sign-up">1,000.00 <span className="text-[20px]">$</span></div>
          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#121A36] p-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime text-bg"><Sparkles size={15} fill="currentColor" /></span>
            <div><div className="text-[15px] font-medium">Up to 1,000 USDT in rewards</div><div className="text-[12px] text-muted">Sign up and verify · conditions apply</div></div>
          </div>
          <Button block className="mt-4" onClick={() => d({ t: 'push', r: { name: 'signup' } })}>Registration</Button>
          <button className="mx-auto mt-3.5 flex items-center gap-2 text-[15px] font-medium text-ink/90 hover:text-ink" onClick={() => { d({ t: 'demo', on: true }); d({ t: 'tab', tab: 'trade' }) }}>
            <PlayCircle size={17} fill="#EEF2FF" stroke="#0C1020" /> or try Demo trading
          </button>
        </div>

        <button className="mt-4 flex w-full items-center gap-2 rounded-full bg-surface px-3 py-2 text-left text-[13px]">
          <span className="flex items-center gap-1 rounded-full bg-elevated px-2 py-0.5 text-[11px] font-semibold text-ink"><Newspaper size={12} className="text-lime" />News</span>
          <span className="truncate">Bitcoin (BTC) dips below 101,000 USDT…</span><span className="ml-auto shrink-0 text-[12px] text-faint">Jul 18</span>
        </button>

        <div className="mt-6 flex items-center justify-between gap-3">
          <div><h2 className="text-[22px] font-medium">Starter pairs</h2><p className="text-[13px] text-muted">Pick pairs for your favorites</p></div>
          <Segmented size="sm" tone="dark" value={mkt} onChange={setMkt} options={[{ v: 'spot', label: 'Spot' }, { v: 'deriv', label: 'Derivative' }]} />
        </div>
        <div className="mt-3"><Chips value={tab} onChange={setTab} options={['Favorites', 'Popular', 'New', 'Active coins']} /></div>
        <div className="mt-3 space-y-2">
          {list.map((sym) => {
            const c = coin(sym), on = picked.includes(sym)
            return (
              <button key={sym} onClick={() => setPicked(on ? picked.filter((x) => x !== sym) : [...picked, sym])} aria-pressed={on}
                className={cx('flex w-full items-center gap-3 rounded-full bg-surface py-3 pr-3.5 pl-3 text-left ring-1 transition', on ? 'ring-lime/45' : 'ring-lime/20')}>
                <CoinIcon sym={c.sym} color={c.color} size={32} />
                <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden whitespace-nowrap"><span className="truncate text-[15px] font-medium">{c.sym}</span>{c.risk && <RiskBadge />}<span className="text-[12px] text-faint">/ USDT</span></div>
                <div className="text-right"><div className="tnum text-[15px] font-medium">{fmtPrice(c.price)}</div><Change v={c.change} /></div>
                <CheckCircle on={on} />
              </button>
            )
          })}
        </div>
        <Button block className="mt-4" disabled={!picked.length} onClick={() => { picked.forEach((p) => !s.favorites.includes(p) && d({ t: 'fav', sym: p })); d({ t: 'toast', msg: `${picked.length} pairs in favorites` }) }}>
          Add {picked.length} to favorites
        </Button>
      </div>
    </div>
  )
}

/* ---------- After sign-up: first steps checklist ---------- */
function UserHome() {
  const { s, d } = useStore()
  const deposited = Object.keys(s.spot).length > 0
  const demoDone = s.orders.some((o) => o.demo)
  const steps = [
    { id: 'acc', title: 'Create an account', sub: 'Done', done: true },
    { id: 'kyc', title: 'Verify your identity', sub: s.stage === 'review' ? 'Under review · usually a few minutes' : '3 min · unlocks deposits', done: s.stage === 'verified', action: s.stage === 'registered' ? 'Start' : undefined, go: () => d({ t: 'push', r: { name: 'verify' } }) },
    { id: 'demo', title: 'Try a demo trade', sub: '1,000 practice USDT, no risk', done: demoDone, go: () => { d({ t: 'demo', on: true }); d({ t: 'tab', tab: 'trade' }) } },
    { id: 'dep', title: 'Make your first deposit', sub: s.stage === 'verified' ? 'Card, P2P or crypto' : 'Available after verification', done: deposited, locked: s.stage !== 'verified', go: () => d({ t: 'push', r: { name: 'method' } }) },
  ]
  const done = steps.filter((x) => x.done).length
  const total = spotUsd(s)

  return (
    <div className="pb-32">
      <Header />
      <div className="px-5">
        {done < 4 ? (
          <>
            <h1 className="text-[26px] font-medium">Welcome to Bitlime</h1>
            <p className="text-[13px] text-muted">Four steps to get started.</p>
            <Card className="mt-4 p-4">
              <div className="flex items-center justify-between"><h2 className="text-[16px] font-semibold">Your first steps</h2><span className="rounded-full bg-lime/15 px-2 py-0.5 text-[12px] font-semibold text-lime">{done} of 4</span></div>
              <div className="mt-3 flex gap-1.5">{steps.map((x) => <span key={x.id} className={cx('h-1 flex-1 rounded-full', x.done ? 'bg-lime' : 'bg-elevated')} />)}</div>
              <ul className="mt-2 divide-y divide-line/70">
                {steps.map((x) => (
                  <li key={x.id}>
                    <button disabled={x.done || x.locked || (x.id === 'kyc' && s.stage === 'review')} onClick={x.go} className="flex w-full items-center gap-3 py-3 text-left disabled:cursor-default">
                      <CheckCircle on={x.done} />
                      <div className="flex-1"><div className={cx('text-[15px] font-semibold', x.done && 'text-muted line-through decoration-1')}>{x.title}</div><div className="text-[12px] text-muted">{x.sub}</div></div>
                      {x.locked ? <Lock size={16} className="text-faint" /> : x.action ? <span className="rounded-full bg-lime px-3 py-1 text-[13px] font-semibold text-bg">{x.action}</span> : !x.done && <ChevronRight size={18} className="text-faint" />}
                    </button>
                  </li>
                ))}
              </ul>
            </Card>
          </>
        ) : null}

        {deposited && (
          <div className={cx(BALANCE, 'mt-4 p-5')}>
            <div className="flex items-center justify-between text-[13px] text-muted">
              <button className="flex items-center gap-1.5" onClick={() => d({ t: 'hide' })} aria-label={s.hidden ? 'Show balance' : 'Hide balance'}>Overall balance {s.hidden ? <EyeOff size={14} /> : <Eye size={14} />}</button>
              <span className="rounded-full bg-white/8 px-2.5 py-1 text-[12px] font-medium text-ink">USD</span>
            </div>
            <div className="tnum mt-3 text-[46px] leading-none font-semibold tracking-tight">{s.hidden ? '••••••' : <>{fmt(total, 0)} <span className="text-[24px] text-muted">$</span></>}</div>
            <div className="mt-3 flex items-center gap-2 text-[13px] text-muted"><span className="flex items-center gap-1 rounded-full bg-[#2B3F2A] px-2 py-0.5 font-semibold text-up"><Triangle size={9} fill="currentColor" />0.00%</span>past 24 hours</div>
            <Button block className="mt-4" onClick={() => d({ t: 'push', r: { name: 'method' } })}>Buy / enter / P2P</Button>
          </div>
        )}

        <div className="mt-5 grid grid-cols-5 gap-1 text-center text-[13px]">
          {[
            { l: 'Education', I: GraduationCap, go: () => d({ t: 'push', r: { name: 'lesson', id: 'what' } }) },
            { l: 'Bonus', I: Gift, go: () => d({ t: 'toast', msg: 'Rewards unlock after the first deposit' }) },
            { l: 'Wallet', I: Wallet, go: () => d({ t: 'tab', tab: 'assets' }) },
            { l: 'Earn', I: TrendingUp, go: () => d({ t: 'tab', tab: 'earn' }) },
            { l: 'More', I: LayoutGrid, go: () => d({ t: 'tab', tab: 'markets' }) },
          ].map(({ l, I, go }) => (
            <button key={l} onClick={go} className="flex flex-col items-center gap-2 text-ink/90 hover:text-ink"><span className="grid h-14 w-14 place-items-center rounded-full bg-surface text-lime"><I size={22} /></span>{l}</button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between"><h2 className="text-[22px] font-medium">Learn the basics</h2><button className="text-[13px] font-semibold text-lime" onClick={() => d({ t: 'push', r: { name: 'lesson', id: 'what' } })}>All lessons</button></div>
        <div className="no-scrollbar -mx-5 mt-3 flex gap-3 overflow-x-auto px-5">
          {([['what', 'What is cryptocurrency?', '2 min'], ['networks', 'Why networks matter', '4 min']] as const).map(([id, t, m]) => {
            const done = s.lessons.includes(id)
            return (
              <button key={id} onClick={() => d({ t: 'push', r: { name: 'lesson', id } })} className="w-[160px] shrink-0 rounded-2xl bg-surface p-4 text-left">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-elevated"><GraduationCap size={16} /></span>
                <div className="mt-6 text-[15px] leading-tight font-semibold">{t}</div>
                <div className="mt-3 flex items-center justify-between text-[12px] text-muted">{m}<span className={cx('rounded-full px-2 py-0.5 font-semibold', done ? 'bg-elevated text-muted' : 'bg-lime/15 text-lime')}>{done ? 'Done' : 'Start'}</span></div>
              </button>
            )
          })}
        </div>

        <h2 className="mt-6 text-[22px] font-medium">Markets</h2>
        <Card className="mt-3 divide-y divide-line/70 px-3">
          {['BTC', 'ETH', 'SOL'].map((sym) => <MarketRow key={sym} sym={sym} />)}
        </Card>
        <Button variant="secondary" block size="md" className="mt-3" onClick={() => d({ t: 'tab', tab: 'markets' })}>All markets <ChevronRight size={16} /></Button>
      </div>
    </div>
  )
}

export function MarketRow({ sym, onClick }: { sym: string; onClick?: () => void }) {
  const { d } = useStore()
  const c = COINS.find((x) => x.sym === sym)!
  return (
    <button onClick={onClick ?? (() => d({ t: 'push', r: { name: 'pair', sym } }))} className="flex w-full items-center gap-3 py-3 text-left">
      <CoinIcon sym={c.sym} color={c.color} size={36} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 overflow-hidden whitespace-nowrap"><span className="truncate text-[15px] font-medium">{c.sym}</span><span className="text-[12px] text-faint">/ USDT</span></div>
        <div className="text-[12px] text-faint">Vol {c.vol} USDT</div>
      </div>
      <div className="tnum text-right text-[15px] font-medium">{fmtPrice(c.price)}</div>
      <Change v={c.change} solid />
    </button>
  )
}

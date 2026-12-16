import { ArrowLeftRight, ChevronRight, Eye, EyeOff, GraduationCap, History, Info, Lock, Plus, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { coin, coinMeta, fmt, STAKES } from '../lib/data'
import { demoUsd, spotUsd, stakedUsd, useStore } from '../lib/store'
import { Button, Card, CoinIcon, IconButton, Segmented, Tip, TopBar, cx } from '../ui'

/* ---------- Earn: staking overview ---------- */
export function Earn() {
  const { s, d } = useStore()
  const [tab, setTab] = useState<'pos' | 'avail'>(s.positions.length ? 'pos' : 'avail')
  useEffect(() => {
    if (!s.positions.some((p) => p.status === 'Activating')) return
    const t = setTimeout(() => d({ t: 'activate' }), 4000)
    return () => clearTimeout(t)
  }, [s.positions, d])
  const total = stakedUsd(s)
  return (
    <div className="px-5 pb-32">
      <div className="flex h-20 items-center justify-between"><h1 className="text-[32px] font-medium">Staking</h1><div className="flex gap-2"><IconButton label="History"><History size={18} /></IconButton><IconButton label="About staking"><Info size={18} fill="#EEF2FF" stroke="#19203B" /></IconButton></div></div>
      <div className="rounded-[24px] bg-[#1E2751] p-5">
        <div className="text-[13px] text-muted">Total staked</div>
        <div className="tnum mt-2 text-[34px] leading-none font-semibold">{fmt(total)} $</div>
        <div className="mt-4 flex gap-10 text-[13px] text-muted"><div>Rewards earned<div className="tnum mt-0.5 text-[17px] font-semibold text-lime">{fmt(total * 0.0021)} $</div></div><div>Today<div className="tnum mt-0.5 text-[17px] font-semibold text-lime">+{fmt(total * 0.00019)} $</div></div></div>
      </div>
      <div className="mt-4"><Segmented value={tab} onChange={setTab} options={[{ v: 'pos', label: `My positions (${s.positions.length})` }, { v: 'avail', label: 'Available' }]} /></div>
      {tab === 'pos' ? (
        s.positions.length ? (
          <div className="mt-3 space-y-2">
            {s.positions.map((p, i) => {
              const st = STAKES.find((x) => x.sym === p.sym)!
              return (
                <Card key={i} className="flex items-center gap-3 rounded-[20px] px-4 py-3.5">
                  <CoinIcon sym={p.sym} color={coin(p.sym).color} />
                  <div className="flex-1"><div className="text-[16px] font-medium">{fmt(p.amount, 2)} {p.sym}</div><div className="text-[12px] text-muted">{st.apr}% APR · rewards +0 {p.sym}</div></div>
                  <span className={cx('rounded-full px-2.5 py-1 text-[12px] font-medium', p.status === 'Active' ? 'bg-[#2B3F2A] text-up' : 'bg-[#3D3420] text-[#F2C46B]')}>{p.status}</span>
                </Card>
              )
            })}
          </div>
        ) : <p className="mt-6 text-center text-[14px] text-muted">No positions yet. Pick a coin in Available.</p>
      ) : (
        <>
          <h2 className="mt-6 text-[22px] font-medium">Available to stake</h2>
          <Card className="mt-3 divide-y divide-line/70 px-4">
            {STAKES.map((st) => (
              <button key={st.sym} onClick={() => d({ t: 'push', r: { name: 'stake', sym: st.sym } })} className="flex w-full items-center gap-3 py-3.5 text-left">
                <CoinIcon sym={st.sym} color={coin(st.sym).color} />
                <div className="flex-1"><div className="text-[15px] font-medium">{st.sym} · {coin(st.sym).name}</div><div className="text-[12px] text-muted">Unstake {st.unstake}</div></div>
                <div className="text-right"><div className="tnum text-[15px] font-semibold text-lime">{st.apr}%</div><div className="text-[11px] text-faint">APR</div></div>
                <ChevronRight size={16} className="text-faint" />
              </button>
            ))}
          </Card>
        </>
      )}
      <button onClick={() => d({ t: 'push', r: { name: 'lesson', id: 'what' } })} className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-surface p-4 text-left">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-bg"><GraduationCap size={18} /></span>
        <div><div className="text-[14px] font-semibold">New to staking?</div><div className="text-[12px] text-muted">How staking works · 3 min in Academy</div></div>
      </button>
    </div>
  )
}

/* ---------- Stake: estimate first, lock warning on the first stake ---------- */
export function Stake({ sym }: { sym: string }) {
  const { s, d } = useStore()
  const st = STAKES.find((x) => x.sym === sym)!
  const avail = s.spot[sym] ?? 0
  const sample = avail > 0 ? avail : 10
  const [v, setV] = useState('')
  const [tip, setTip] = useState(!s.seen.includes('stake'))
  const amt = parseFloat(v) || 0
  const price = coin(sym).price
  const yr = amt * st.apr / 100
  const over = amt > avail
  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={() => d({ t: 'pop' })} title={`Stake ${sym}`} />
      <div className="flex-1 overflow-y-auto px-5 pb-8">
        <Card className="p-4">
          <div className="text-[12px] text-muted">Amount</div>
          <div className="mt-1 flex items-baseline gap-2">
            <input inputMode="decimal" value={v} onChange={(e) => setV(e.target.value.replace(/[^\d.]/g, ''))} placeholder="0" aria-label={`Amount of ${sym}`} className="tnum w-full min-w-0 bg-transparent text-[34px] font-bold outline-none placeholder:text-faint" />
            <span className="text-[16px] font-semibold text-muted">{sym}</span>
          </div>
          <div className={cx('mt-1 text-[12px]', over ? 'text-down' : 'text-faint')}>{over ? (avail ? `Only ${fmt(avail, 2)} ${sym} available` : `No ${sym} yet. Deposit ${sym} first, or explore with the numbers`) : `Available ${fmt(avail, 2)} ${sym} · min 0.01 ${sym}`}</div>
        </Card>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {[25, 50, 75, 100].map((p) => <button key={p} onClick={() => setV(String(+(sample * p / 100).toFixed(2)))} className="h-9 rounded-full bg-surface text-[13px] font-semibold text-muted hover:text-ink">{p === 100 ? 'Max' : `${p}%`}</button>)}
        </div>
        <Card className="mt-3 space-y-2 p-4 text-[13px]">
          <div className="font-semibold">Estimated rewards at {st.apr}% APR</div>
          {[['Per day', yr / 365], ['Per month', yr / 12], ['Per year', yr]].map(([k, n]) => (
            <div key={k as string} className="flex justify-between"><span className="text-muted">{k}</span><span className="tnum font-semibold text-lime">{fmt(n as number, 4)} {sym} ≈ {fmt((n as number) * price)} $</span></div>
          ))}
          <div className="pt-1 text-[11px] text-faint">Estimate, not guaranteed. APR changes over time.</div>
        </Card>
        <div className="mt-3 flex items-start gap-3 rounded-2xl p-4 ring-1 ring-ink/80"><Lock size={18} className="mt-0.5 shrink-0" /><p className="text-[13px] leading-snug">Unstaking takes {st.unstake}. Staked {sym} can’t be traded or sent.</p></div>
        {tip && <div className="mt-3"><Tip step="First stake" title={`Your ${sym} will be locked`} next="Got it" onNext={() => { setTip(false); d({ t: 'seen', id: 'stake' }) }}>While staked and for {st.unstake} after you unstake, you can’t sell or send it.</Tip></div>}
      </div>
      <div className="space-y-2 px-5 pb-10">
        {avail === 0 && <Button block variant="secondary" onClick={() => { d({ t: 'tradeSym', sym }); d({ t: 'tab', tab: 'trade' }) }}>Buy {sym} first</Button>}
        <Button block disabled={!amt || over || tip} onClick={() => { d({ t: 'stake', sym, amount: amt }); d({ t: 'reset', r: { name: 'earn' } }); d({ t: 'toast', msg: `${fmt(amt, 2)} ${sym} staked · activating` }) }}>Continue</Button>
      </div>
    </div>
  )
}

/* ---------- Assets ---------- */
export function Assets() {
  const { s, d } = useStore()
  const [view, setView] = useState<'acc' | 'coin'>('acc')
  const spot = spotUsd(s), earn = stakedUsd(s), total = spot + earn
  const H = (v: string) => (s.hidden ? '••••' : v)
  const coins = Object.entries(s.spot).filter(([, v]) => v > 0.0000001)
  return (
    <div className="px-5 pt-3 pb-32">
      <Segmented size="sm" value="Review" onChange={() => {}} options={['Review', 'Spot', 'Earn', 'Funding'].map((v) => ({ v, label: v }))} />
      <Card className="mt-4 bg-gradient-to-br from-elevated to-surface p-5">
        <div className="flex items-center justify-between text-[13px] text-muted">
          <button className="flex items-center gap-1.5" onClick={() => d({ t: 'hide' })} aria-label={s.hidden ? 'Show balance' : 'Hide balance'}>Overall balance {s.hidden ? <EyeOff size={14} /> : <Eye size={14} />}</button>
          <span className="rounded-full bg-bg/60 px-2.5 py-1 text-[12px] font-semibold">USD</span>
        </div>
        <div className="tnum mt-2 text-[38px] leading-none font-bold">{H(`${fmt(total)} $`)}</div>
        {s.stage === 'guest' && <p className="mt-2 text-[12px] text-muted">Sign up to get a real account. Demo balance: {fmt(demoUsd(s))} USDT</p>}
        <div className="mt-5 grid grid-cols-3 gap-2">
          <Button size="md" onClick={() => d({ t: 'push', r: s.stage === 'verified' ? { name: 'method' } : s.stage === 'guest' ? { name: 'signup' } : { name: 'verify' } })}><Plus size={16} />Deposit</Button>
          <Button size="md" variant="secondary" disabled={!coins.length} onClick={() => d({ t: 'toast', msg: 'Send asks for a 2FA code in the full app' })}><Send size={15} />Send</Button>
          <Button size="md" variant="secondary" disabled={!coins.length} onClick={() => d({ t: 'toast', msg: 'Transfers between accounts are instant and free' })}><ArrowLeftRight size={15} />Transfer</Button>
        </div>
      </Card>
      <div className="mt-5 flex gap-5 text-[15px] font-semibold">
        {([['acc', 'Account'], ['coin', 'Cryptocurrency']] as const).map(([k, l]) => <button key={k} onClick={() => setView(k)} className={cx('pb-1', view === k ? 'border-b-2 border-lime' : 'text-muted')}>{l}</button>)}
      </div>
      {view === 'acc' ? (
        <Card className="mt-3 divide-y divide-line/70 px-4">
          {[['Spot', spot], ['Earn', earn], ['Margin', 0], ['Funding', 0]].map(([k, v]) => (
            <div key={k as string} className="flex items-center justify-between py-4"><span className="font-semibold">{k}</span><span className="tnum flex items-center gap-1 font-semibold">{H(`${fmt(v as number)} $`)}<ChevronRight size={16} className="text-faint" /></span></div>
          ))}
        </Card>
      ) : coins.length ? (
        <Card className="mt-3 divide-y divide-line/70 px-4">
          {coins.map(([k, v]) => {
            const m = coinMeta(k), usd = v * (k === 'USDT' ? 1 : coin(k).price)
            return (
              <div key={k} className="flex items-center gap-3 py-3.5"><CoinIcon sym={k} color={m.color} /><div className="flex-1"><div className="font-semibold">{k}</div><div className="text-[12px] text-faint">{m.name}</div></div><div className="tnum text-right"><div className="font-semibold">{H(fmt(v, k === 'USDT' ? 2 : 6))}</div><div className="text-[12px] text-faint">{H(`${fmt(usd)} $`)}</div></div></div>
            )
          })}
        </Card>
      ) : <p className="mt-6 text-center text-[14px] text-muted">No coins yet. Your first deposit will show up here.</p>}
    </div>
  )
}

/* ---------- Academy lesson ---------- */
const LESSONS = {
  what: { title: 'What is cryptocurrency?', min: '2 min', body: [
    'A cryptocurrency is digital money that lives on a public network instead of in a bank. Bitcoin was the first; thousands followed.',
    'Prices move a lot, sometimes 10% in a day. Start with an amount you are ready to lose, and with large, well-known coins.',
    'Stablecoins like USDT and USDC follow the US dollar. They are the usual way in and out of crypto on an exchange.',
  ] },
  networks: { title: 'Why networks matter', min: '4 min', body: [
    'The same coin can travel on different networks. USDT exists on Tron, Ethereum, BNB Chain and others.',
    'When you deposit, pick the same network as the wallet you send from. If they don’t match, the money can be lost.',
    'Networks differ in fee and speed. Tron (TRC20) is cheap and fast, which is why Bitlime recommends it for USDT.',
  ] },
} as const

export function Lesson({ id }: { id: 'what' | 'networks' }) {
  const { d } = useStore()
  const l = LESSONS[id]
  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={() => d({ t: 'pop' })} title="Academy" />
      <div className="flex-1 overflow-y-auto px-5 pb-8">
        <span className="rounded-full bg-lime/15 px-2.5 py-1 text-[12px] font-semibold text-lime">Beginner path · {l.min}</span>
        <h1 className="mt-4 text-[28px] leading-tight font-semibold">{l.title}</h1>
        <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted">{l.body.map((p, i) => <p key={i}>{p}</p>)}</div>
      </div>
      <div className="px-5 pb-10"><Button block onClick={() => { d({ t: 'lesson', id }); d({ t: 'pop' }); d({ t: 'toast', msg: 'Lesson done' }) }}>Done</Button></div>
    </div>
  )
}

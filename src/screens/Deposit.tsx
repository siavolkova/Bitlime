import { Check, ChevronRight, CircleHelp, Copy, History, PlusCircle, Search, Share2, Users, Repeat } from 'lucide-react'
import { useMemo, useState } from 'react'
import { coinMeta, DEPOSIT_COINS, fmt, networksFor } from '../lib/data'
import { useStore } from '../lib/store'
import { Button, Card, CoinIcon, IconButton, Sheet, TopBar, cx } from '../ui'

/* ---------- Step 1: method, each option explained ---------- */
export function Method() {
  const { s, d } = useStore()
  const [p2p, setP2p] = useState(false)
  const firstTime = !s.seen.includes('method')
  const Row = ({ I, t, sub, onClick, rec }: { I: typeof Users; t: string; sub: string; onClick: () => void; rec?: boolean }) => (
    <button onClick={onClick} className="flex w-full items-center gap-3 p-4 text-left">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-elevated"><I size={19} /></span>
      <div className="flex-1"><div className="flex items-center gap-2 text-[15px] font-semibold">{t}{rec && <span className="rounded-md bg-lime/15 px-1.5 py-0.5 text-[10px] font-bold text-lime">For beginners</span>}</div><div className="text-[12px] text-muted">{sub}</div></div>
      <ChevronRight size={18} className="text-faint" />
    </button>
  )
  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={() => d({ t: 'pop' })} title="Buy / enter / P2P" right={<span className="rounded-full bg-surface px-2.5 py-1 text-[12px] font-semibold">EUR</span>} />
      <div className="flex-1 overflow-y-auto px-5 pb-10">
        <h2 className="mt-2 text-[18px] font-semibold">I don’t have any crypto assets</h2>
        <Card className="mt-3 divide-y divide-line/70">
          <Row I={Users} rec t="P2P trading" sub="Bank transfer, Revolut, Wise" onClick={() => setP2p(true)} />
          <Row I={Repeat} t="Receive via Pay" sub="Get crypto from other Bitlime users" onClick={() => d({ t: 'toast', msg: 'Pay is not part of this prototype' })} />
        </Card>
        {firstTime && (
          <div className="mt-3 rounded-2xl bg-lime/10 p-4 text-[13px] leading-snug text-ink ring-1 ring-lime/30">
            <b>New to crypto?</b> P2P lets you pay a verified seller by bank transfer. Bitlime holds the crypto until the seller confirms your payment.
            <button className="mt-2 block font-semibold text-lime" onClick={() => d({ t: 'seen', id: 'method' })}>Got it</button>
          </div>
        )}
        <h2 className="mt-6 text-[18px] font-semibold">I have crypto assets</h2>
        <Card className="mt-3">
          <Row I={PlusCircle} t="Deposit cryptocurrency" sub="Send from another wallet or exchange" onClick={() => d({ t: 'push', r: { name: 'selectCoin' } })} />
        </Card>
        <button onClick={() => d({ t: 'push', r: { name: 'lesson', id: 'networks' } })} className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-surface p-4 text-left">
          <CircleHelp size={20} className="text-lime" /><div className="flex-1 text-[14px]"><b>Before your first deposit:</b> why networks matter · 4 min</div><ChevronRight size={18} className="text-faint" />
        </button>
      </div>
      <Sheet open={p2p} onClose={() => setP2p(false)} title="P2P trading">
        <p className="text-[14px] leading-relaxed text-muted">You choose a seller, transfer euros from your bank, and the USDT lands in your account. Sellers are verified, and Bitlime holds the crypto in escrow until the seller confirms your payment.</p>
        <ul className="mt-4 space-y-2 text-[14px]">
          {['Enter how much you want to pay', 'Pick a seller by payment method and rating', 'Transfer and tap “I’ve paid”'].map((t, i) => (
            <li key={t} className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-elevated text-[12px] font-bold">{i + 1}</span>{t}</li>
          ))}
        </ul>
        <p className="mt-4 rounded-xl bg-elevated p-3 text-[12px] text-muted">The P2P flow is in the Figma file; this prototype covers the crypto deposit.</p>
        <Button block className="mt-5" onClick={() => { setP2p(false); d({ t: 'push', r: { name: 'selectCoin' } }) }}>Try crypto deposit instead</Button>
      </Sheet>
    </div>
  )
}

/* ---------- Step 2: coin, then a network sheet with fees and timing ---------- */
export function SelectCoin() {
  const { d } = useStore()
  const [q, setQ] = useState('')
  const [pick, setPick] = useState<string | null>(null)
  const list = useMemo(() => DEPOSIT_COINS.map(coinMeta).filter((c) => (c.sym + c.name).toLowerCase().includes(q.toLowerCase())), [q])
  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={() => d({ t: 'pop' })} title="Select a coin" right={<IconButton label="History"><History size={18} /></IconButton>} />
      <div className="flex-1 overflow-y-auto px-5 pb-10">
        <label className="flex h-12 items-center gap-2 rounded-full bg-surface px-4"><Search size={18} className="text-faint" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search coin" className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-faint" /></label>
        {!q && (
          <>
            <h2 className="mt-5 text-[18px] font-semibold">Popular coins</h2>
            <div className="mt-3 flex flex-wrap gap-2">{['USDT', 'ETH', 'TON', 'SOL', 'USDC'].map((c) => <button key={c} onClick={() => setPick(c)} className="h-8 rounded-full bg-surface px-3.5 text-[13px] font-semibold hover:bg-elevated">{c}</button>)}</div>
          </>
        )}
        <h2 className="mt-6 text-[18px] font-semibold">Coins</h2>
        <Card className="mt-3 divide-y divide-line/70 px-3">
          {list.map((c) => (
            <button key={c.sym} onClick={() => setPick(c.sym)} className="flex w-full items-center gap-3 py-3 text-left">
              <CoinIcon sym={c.sym} color={c.color} size={36} />
              <div><div className="font-semibold">{c.sym}</div><div className="text-[12px] text-faint">{c.name}</div></div>
            </button>
          ))}
          {!list.length && <div className="py-6 text-center text-[14px] text-muted">No coins match “{q}”</div>}
        </Card>
      </div>
      <Sheet open={!!pick} onClose={() => setPick(null)} title="Select a network">
        <p className="-mt-2 mb-3 text-[13px] text-muted">Use the same network as the wallet you send from, or the funds may be lost.</p>
        <div className="space-y-2">
          {pick && networksFor(pick).map((n) => (
            <button key={n.id} onClick={() => { const s = pick; setPick(null); d({ t: 'push', r: { name: 'address', sym: s, network: n.name } }) }} className="w-full rounded-[20px] bg-elevated p-4 text-left transition hover:ring-1 hover:ring-lime/40">
              <div className="flex items-center gap-2 text-[15px] font-semibold">{n.name}{n.recommended && <span className="rounded-md bg-lime px-1.5 py-0.5 text-[10px] font-bold text-bg">Recommended</span>}<ChevronRight size={16} className="ml-auto text-faint" /></div>
              <div className="mt-2 grid grid-cols-3 gap-2 text-[12px]">
                <div><div className="text-faint">Confirmations</div><div className="font-semibold">{n.conf}</div></div>
                <div><div className="text-faint">Min. deposit</div><div className="font-semibold">&gt; {n.min}</div></div>
                <div><div className="text-faint">Arrival</div><div className="font-semibold">{n.arrival}</div></div>
              </div>
            </button>
          ))}
        </div>
      </Sheet>
    </div>
  )
}

/* ---------- Step 3: address with QR, copy and share ---------- */
function FakeQR({ seed }: { seed: string }) {
  let x = [...seed].reduce((a, c) => a + c.charCodeAt(0), 13)
  const r = () => ((x = (x * 16807) % 2147483647) - 1) / 2147483646
  const N = 25, cells: [number, number][] = []
  const finder = (i: number, j: number) => [[0, 0], [0, N - 7], [N - 7, 0]].some(([a, b]) => i >= a && i < a + 7 && j >= b && j < b + 7)
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (!finder(i, j) && r() > 0.52) cells.push([i, j])
  return (
    <svg viewBox={`0 0 ${N} ${N}`} className="h-full w-full" role="img" aria-label="QR code of the deposit address">
      <rect width={N} height={N} fill="#fff" />
      {cells.map(([i, j]) => <rect key={`${i}-${j}`} x={j} y={i} width="1" height="1" fill="#0C1020" />)}
      {[[0, 0], [0, N - 7], [N - 7, 0]].map(([a, b]) => (
        <g key={`${a}${b}`}><rect x={b} y={a} width="7" height="7" fill="#0C1020" /><rect x={b + 1} y={a + 1} width="5" height="5" fill="#fff" /><rect x={b + 2} y={a + 2} width="3" height="3" fill="#0C1020" /></g>
      ))}
      <circle cx={N / 2} cy={N / 2} r="2.6" fill="#D5F24D" stroke="#0C1020" strokeWidth=".6" />
    </svg>
  )
}

export function Address({ sym, network }: { sym: string; network: string }) {
  const { d } = useStore()
  const [copied, setCopied] = useState(false)
  const addr = `TC8sPZtH5aFfDofbjTBptHdNM2v9Wb1${sym}${network.length}`
  const short = `${addr.slice(0, 8)}…${addr.slice(-6)}`
  const copy = async () => { try { await navigator.clipboard.writeText(addr) } catch { /* clipboard may be blocked in an iframe */ } setCopied(true); setTimeout(() => setCopied(false), 1500) }
  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={() => d({ t: 'pop' })} title={`Deposit ${sym}`} right={<IconButton label="Help" onClick={() => d({ t: 'push', r: { name: 'lesson', id: 'networks' } })}><CircleHelp size={18} /></IconButton>} />
      <div className="flex-1 overflow-y-auto px-5 pb-6 text-center">
        <Card className="mx-auto mt-2 w-[220px] p-4"><div className="aspect-square overflow-hidden rounded-xl"><FakeQR seed={addr} /></div></Card>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1 text-[12px] font-semibold text-muted">Network: <span className="text-ink">{network}</span></div>
        <h1 className="mt-5 text-[22px] leading-tight font-semibold">Address for funding your Bitlime balance</h1>
        <p className="mt-2 text-[13px] text-muted">Send only {sym} on {network} to this address.</p>
        <button onClick={copy} className="mt-5 flex w-full items-center justify-between rounded-2xl bg-surface px-4 py-4 text-left">
          <span className="tnum text-[15px] font-semibold">{short}</span>
          <span className={cx('flex items-center gap-1 text-[13px] font-semibold', copied ? 'text-up' : 'text-lime')}>{copied ? <><Check size={16} />Copied</> : <><Copy size={16} />Copy</>}</span>
        </button>
      </div>
      <div className="space-y-2 px-5 pb-10">
        <Button block onClick={() => d({ t: 'toast', msg: 'Share sheet opens here' })}><Share2 size={18} />Share</Button>
        <Button block variant="secondary" onClick={() => { const amount = sym === 'USDT' ? 500 : sym === 'SOL' ? 12.4 : sym === 'TON' ? 80 : sym === 'USDC' ? 500 : 0.15; d({ t: 'deposit', sym, amount }); d({ t: 'reset', r: { name: 'credited', sym, amount, network } }) }}>Simulate incoming deposit</Button>
      </div>
    </div>
  )
}

/* ---------- Step 4: status with network, confirmations, TxID ---------- */
export function Credited({ sym, amount, network }: { sym: string; amount: number; network: string }) {
  const { d } = useStore()
  return (
    <div className="flex h-full flex-col px-5">
      <div className="flex flex-1 flex-col items-center pt-16 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-lime text-bg"><Check size={38} strokeWidth={3} /></span>
        <h1 className="mt-6 text-[28px] font-semibold">{fmt(amount, sym === 'USDT' ? 0 : 2)} {sym} credited</h1>
        <p className="mt-1 text-[14px] text-muted">Added to your Spot account</p>
        <Card className="mt-8 w-full divide-y divide-line/60 px-4 text-[14px]">
          {[['Network', network], ['Confirmations', '1 / 1'], ['Time', 'Today, 11:03'], ['TxID', '8f3a…c21e']].map(([k, v]) => (
            <div key={k} className="flex justify-between py-3"><span className="text-muted">{k}</span><span className="font-semibold">{v}</span></div>
          ))}
        </Card>
      </div>
      <div className="space-y-2 pb-10">
        <Button block onClick={() => { d({ t: 'demo', on: false }); d({ t: 'tab', tab: 'trade' }) }}>Trade</Button>
        <Button block variant="secondary" onClick={() => d({ t: 'reset', r: { name: 'home' } })}>Back to Main</Button>
      </div>
    </div>
  )
}

import { ChartLine, ChevronDown, CircleHelp, Ellipsis, FileText, Play, Search, SlidersHorizontal, Star, Bell, Share2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { coin, COINS, fmt, fmtPrice } from '../lib/data'
import { useStore } from '../lib/store'
import { BleedChips, BleedTabs, Button, Candles, Card, Change, CoinIcon, IconButton, RiskBadge, Segmented, Sheet, Tip, TopBar, cx } from '../ui'
import { MarketRow } from './Home'

/* ---------- Order book (static, around the price) ---------- */
function Book({ price }: { price: number }) {
  const rows = (side: 1 | -1) => Array.from({ length: 6 }, (_, i) => ({ p: price * (1 + side * (i + 1) * 0.00008), q: ((i * 37) % 11) / 10 + 0.05 }))
  const asks = rows(1).reverse(), bids = rows(-1)
  return (
    <div className="tnum text-[11px]">
      <div className="mb-1 flex justify-between leading-tight text-faint"><span>Price<br />(USDT)</span><span className="text-right">Qty<br />(BTC)</span></div>
      {asks.map((r, i) => <div key={i} className="relative flex justify-between py-[3px]"><span className="absolute inset-y-0 right-0 bg-down/12" style={{ width: `${r.q * 60}%` }} /><span className="relative text-down">{fmtPrice(r.p)}</span><span className="relative text-muted">{r.q.toFixed(4)}</span></div>)}
      <div className="py-1.5 text-[15px] font-bold">{fmtPrice(price)}</div>
      {bids.map((r, i) => <div key={i} className="relative flex justify-between py-[3px]"><span className="absolute inset-y-0 right-0 bg-up/12" style={{ width: `${r.q * 60}%` }} /><span className="relative text-up">{fmtPrice(r.p)}</span><span className="relative text-muted">{r.q.toFixed(4)}</span></div>)}
    </div>
  )
}

const TIPS = [
  { title: 'Market order', body: 'Buys right now at the best available price. You see roughly how much you’ll pay before you tap Buy.' },
  { title: 'Amount', body: 'Enter how much USDT to spend. The quantity of BTC is calculated for you.' },
  { title: 'Demo money', body: 'This is practice: 1,000 USDT that isn’t real. Nothing you do here can lose real money.' },
]

export function Trade() {
  const { s, d } = useStore()
  const sym = s.tradeSym
  const setSym = (x: string) => d({ t: 'tradeSym', sym: x })
  const [side, setSide] = useState<'buy' | 'sell'>('buy')
  const [type, setType] = useState<'Market' | 'Limit'>('Market')
  const [amount, setAmount] = useState('')
  const [confirm, setConfirm] = useState(false)
  const [pairSheet, setPairSheet] = useState(false)
  const [tip, setTip] = useState(s.seen.includes('trade-tips') ? -1 : 0)
  const c = coin(sym)
  const demo = s.demoMode || s.stage !== 'verified' || !(s.spot.USDT > 0)
  const usdtAvail = demo ? s.demo.usdt : s.spot.USDT ?? 0
  const holdAvail = demo ? s.demo.hold[sym] ?? 0 : s.spot[sym] ?? 0
  const usdt = parseFloat(amount.replace(',', '.')) || 0
  const qty = usdt / c.price
  const fee = usdt * 0.001
  const over = side === 'buy' ? usdt > usdtAvail : qty > holdAvail
  const myOrders = s.orders.filter((o) => o.demo === demo)

  const skipTips = () => { setTip(-1); d({ t: 'seen', id: 'trade-tips' }) }
  const place = () => {
    d({ t: 'order', o: { sym, side, qty, price: c.price, usdt, demo } })
    setConfirm(false); setAmount('')
    d({ t: 'toast', msg: `${demo ? 'Demo ' : ''}${side === 'buy' ? 'bought' : 'sold'} ${fmt(qty, 6)} ${sym}` })
  }

  return (
    <div className="pb-32">
      <div className="flex items-center gap-2 px-5 pt-3">
        {['Conversion', 'Spot', 'Margin'].map((x) => <span key={x} className={cx('h-9 rounded-full px-4 text-[15px] leading-9 font-medium', x === 'Spot' ? 'bg-ink text-bg' : 'bg-surface text-muted')}>{x}</span>)}
        <span className="flex-1" />
        <IconButton label="Help" className="h-9 w-9"><CircleHelp size={17} fill="#EEF2FF" stroke="#19203B" /></IconButton>
        <IconButton label="Settings" className="h-9 w-9"><SlidersHorizontal size={16} /></IconButton>
      </div>

      {demo && (
        <div className="mx-5 mt-4 flex items-center gap-3 rounded-[20px] bg-[#1C2620] p-4">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lime text-bg"><Play size={12} fill="currentColor" /></span>
          <div className="flex-1"><div className="text-[15px] font-medium">Demo mode</div><div className="text-[12px] text-muted">Practice balance: {fmt(s.demo.usdt, 0)} USDT · no real money</div></div>
          {s.stage === 'verified' && s.spot.USDT > 0 && <Button size="sm" variant="secondary" onClick={() => d({ t: 'demo', on: false })}>Exit</Button>}
        </div>
      )}

      <div className="mt-4 px-5"><Segmented tone="dark" value="trade" onChange={(v) => v === 'chart' && d({ t: 'push', r: { name: 'pair', sym } })} options={[{ v: 'chart', label: 'Chart' }, { v: 'trade', label: 'Trade' }]} /></div>

      <div className="mt-4 flex items-start justify-between px-5">
        <div>
          <button onClick={() => setPairSheet(true)} className="flex items-center gap-2 text-[20px] font-medium">
            {sym}/USDT {demo && <span className="rounded-md bg-lime px-1.5 py-0.5 text-[11px] font-semibold text-bg">DEMO</span>}<ChevronDown size={16} className="text-muted" />
          </button>
          <div className="mt-1"><Change v={c.change} /></div>
        </div>
        <div className="flex gap-2"><IconButton label="Chart" className="h-9 w-9" onClick={() => d({ t: 'push', r: { name: 'pair', sym } })}><ChartLine size={16} /></IconButton><IconButton label="More" className="h-9 w-9"><Ellipsis size={16} /></IconButton></div>
      </div>

      <div className="mt-4 grid grid-cols-[1fr_118px] gap-3 px-5">
        <div className="space-y-2.5">
          <div className="flex gap-1 rounded-full bg-surface p-1">
            {(['buy', 'sell'] as const).map((x) => (
              <button key={x} onClick={() => setSide(x)} className={cx('h-9 flex-1 rounded-full text-[15px] font-medium capitalize', side === x ? (x === 'buy' ? 'bg-ink text-bg' : 'bg-down text-bg') : 'text-muted')}>{x}</button>
            ))}
          </div>
          <div className="relative">
            <select value={type} onChange={(e) => setType(e.target.value as 'Market' | 'Limit')} aria-label="Order type" className={cx('h-11 w-full appearance-none rounded-xl bg-surface px-3 text-[14px] font-semibold outline-none', tip === 0 && 'ring-2 ring-lime')}>
              <option>Market</option><option>Limit</option>
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute top-3.5 right-3 text-faint" />
          </div>
          <label className={cx('flex h-11 items-center rounded-xl bg-surface px-3', tip === 1 && 'ring-2 ring-lime')}>
            <input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d.,]/g, ''))} placeholder="Amount" aria-label="Amount in USDT" className="tnum min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-faint" />
            <span className="text-[13px] font-semibold text-muted">USDT</span>
          </label>
          <div className="flex gap-1.5">
            {[25, 50, 75, 100].map((p) => (
              <button key={p} onClick={() => setAmount(String(Math.floor((side === 'buy' ? usdtAvail : holdAvail * c.price) * p) / 100))} className="h-7 flex-1 rounded-lg bg-surface text-[11px] font-semibold text-muted hover:text-ink">{p}%</button>
            ))}
          </div>
          <div className="text-[12px] leading-snug">
            {usdt > 0 ? (
              <span className={over ? 'text-down' : 'text-lime'}>{over ? `Not enough ${side === 'buy' ? 'USDT' : sym}` : `You’ll ${side === 'buy' ? 'get' : 'sell'} ≈ ${fmt(qty, 6)} ${sym} at market price`}</span>
            ) : (
              <span className="text-muted">Available: {side === 'buy' ? `${fmt(usdtAvail)} USDT` : `${fmt(holdAvail, 6)} ${sym}`}</span>
            )}
          </div>
          <Button block size="md" variant={side === 'buy' ? 'primary' : 'secondary'} className={side === 'sell' ? '!bg-down !text-bg' : ''} disabled={!usdt || over} onClick={() => setConfirm(true)}>
            {side === 'buy' ? 'Buy' : 'Sell'}{demo ? ' · demo' : ''}
          </Button>
        </div>
        <Book price={c.price} />
      </div>

      {tip >= 0 && (
        <div className="mt-3 px-5">
          <Tip step={`Tip ${tip + 1} of 3`} title={TIPS[tip].title} onSkip={skipTips} next={tip === 2 ? 'Got it' : 'Next'} onNext={() => (tip === 2 ? skipTips() : setTip(tip + 1))}>{TIPS[tip].body}</Tip>
        </div>
      )}

      <div className="mt-6 px-5">
        <div className="flex items-center gap-4 text-[16px] font-medium"><span>{demo ? 'Demo orders' : 'Orders'} ({myOrders.length})</span><span className="text-muted">Order history</span></div>
        {myOrders.length ? (
          <Card className="mt-3 divide-y divide-line/70 px-4">
            {myOrders.map((o) => (
              <div key={o.id} className="flex items-center justify-between py-3 text-[13px]">
                <div><div className="font-semibold"><span className={o.side === 'buy' ? 'text-up' : 'text-down'}>{o.side === 'buy' ? 'Buy' : 'Sell'}</span> {o.sym}/USDT</div><div className="text-faint">Market · filled</div></div>
                <div className="tnum text-right"><div className="font-semibold">{fmt(o.qty, 6)} {o.sym}</div><div className="text-faint">{fmt(o.usdt)} USDT</div></div>
              </div>
            ))}
          </Card>
        ) : (
          <div className="mt-6 flex flex-col items-center gap-2 text-[13px] text-muted"><span className="grid h-10 w-10 place-items-center rounded-full bg-surface"><FileText size={18} /></span>No orders</div>
        )}
      </div>

      <Sheet open={confirm} onClose={() => setConfirm(false)} title="Confirm order">
        <Card className="divide-y divide-line/60 bg-elevated px-4 text-[14px]">
          {[['Pair', `${sym}/USDT`], ['Side', side === 'buy' ? 'Buy' : 'Sell'], ['Type', type], ['Price', `≈ ${fmtPrice(c.price)} USDT`], ['Quantity', `${fmt(qty, 6)} ${sym}`], ['Total', `≈ ${fmt(usdt)} USDT`], ['Fee (0.1%)', `≈ ${fmt(fee, 3)} USDT`]].map(([k, v]) => (
            <div key={k} className="flex justify-between py-2.5"><span className="text-muted">{k}</span><span className={cx('tnum font-semibold', k === 'Side' && (side === 'buy' ? 'text-up' : 'text-down'))}>{v}</span></div>
          ))}
        </Card>
        {demo && <p className="mt-3 text-[12px] text-muted">Demo order: uses practice USDT only.</p>}
        <Button block className="mt-5" onClick={place}>Confirm {side}</Button>
      </Sheet>

      <Sheet open={pairSheet} onClose={() => setPairSheet(false)} title="Choose a pair">
        <div className="divide-y divide-line/60">
          {COINS.filter((x) => x.sym !== 'USDC').map((x) => <MarketRow key={x.sym} sym={x.sym} onClick={() => { setSym(x.sym); setPairSheet(false) }} />)}
        </div>
      </Sheet>
    </div>
  )
}

/* ---------- Markets ---------- */
export function Markets() {
  const { s } = useStore()
  const [tab, setTab] = useState<'Market' | 'Favorites' | 'Gainers'>('Market')
  const [sector, setSector] = useState<'All' | 'Layer 1' | 'Solana' | 'RWA' | 'Meme' | 'AI'>('All')
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    let l = COINS.filter((c) => c.sym !== 'USDC')
    if (tab === 'Favorites') l = l.filter((c) => s.favorites.includes(c.sym))
    if (tab === 'Gainers') l = [...l].sort((a, b) => b.change - a.change)
    if (sector !== 'All') l = l.filter((c) => c.sector === sector)
    if (q) l = l.filter((c) => (c.sym + c.name).toLowerCase().includes(q.toLowerCase()))
    return l
  }, [tab, sector, q, s.favorites])
  return (
    <div className="px-5 pt-3 pb-32">
      <div className="flex gap-2">
        <label className="flex h-11 flex-1 items-center gap-2 rounded-full bg-surface px-4"><Search size={17} className="text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pairs" className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted" /></label>
        <IconButton label="More" className="h-11 w-11"><Ellipsis size={18} /></IconButton>
      </div>
      <div className="mt-5"><BleedChips value={tab} onChange={setTab} options={['Market', 'Favorites', 'Gainers']} /></div>
      <div className="mt-4 text-[15px] font-medium text-muted">Spot</div>
      <div className="mt-2"><BleedTabs value={sector} onChange={setSector} options={['All', 'Layer 1', 'Solana', 'RWA', 'Meme', 'AI']} /></div>
      <Card className="mt-3 divide-y divide-line/70 px-4 pt-1">
        <div className="flex justify-between pt-2 pb-1 text-[12px] text-faint"><span>Trading pairs</span><span className="flex gap-9"><span>Price</span><span>24h change</span></span></div>
        {list.map((c) => <MarketRow key={c.sym} sym={c.sym} />)}
        {!list.length && <div className="py-8 text-center text-[14px] text-muted">{tab === 'Favorites' ? 'No favorites yet. Tap the star on a pair.' : 'Nothing found'}</div>}
      </Card>
    </div>
  )
}

/* ---------- Pair ---------- */
export function Pair({ sym }: { sym: string }) {
  const { s, d } = useStore()
  const c = coin(sym)
  const [tf, setTf] = useState('1h')
  const fav = s.favorites.includes(sym)
  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={() => d({ t: 'pop' })} title={<span className="flex items-center gap-1.5">{sym}<span className="text-[13px] font-medium text-faint">/ USDT</span>{c.risk && <RiskBadge />}</span>}
        right={<>
          <IconButton label={fav ? 'Remove from favorites' : 'Add to favorites'} className="h-9 w-9" onClick={() => d({ t: 'fav', sym })}><Star size={16} className={fav ? 'fill-lime text-lime' : ''} /></IconButton>
          <IconButton label="Price alert" className="h-9 w-9" onClick={() => d({ t: 'toast', msg: `Alert set: ${sym} ±5%` })}><Bell size={16} /></IconButton>
        </>} />
      <div className="flex-1 overflow-y-auto px-5 pb-32">
        <div className="flex items-center gap-3">
          <CoinIcon sym={c.sym} color={c.color} size={40} />
          <div><div className="tnum text-[28px] leading-none font-bold">{fmtPrice(c.price)}</div><div className="mt-1 flex items-center gap-2 text-[13px] text-muted">≈ {fmtPrice(c.price)} $ <Change v={c.change} /></div></div>
        </div>
        {c.risk && <p className="mt-3 rounded-xl bg-risk/10 p-3 text-[12px] text-risk">High risk: memecoins can lose most of their value within hours.</p>}
        <div className="mt-4 flex gap-1 text-[13px]">
          {['15m', '1h', '4h', '1d', '1w'].map((t) => <button key={t} onClick={() => setTf(t)} className={cx('h-7 rounded-full px-3 font-semibold', tf === t ? 'bg-elevated' : 'text-muted')}>{t}</button>)}
        </div>
        <div className="mt-2 rounded-2xl bg-surface p-2"><Candles seed={sym + tf} /></div>
        <div className="mt-2 flex gap-3 text-[11px] text-faint"><span className="text-lime">MA(7)</span><span>Vol {c.vol} USDT</span></div>
        <div className="mt-4 grid grid-cols-5 gap-2 text-center text-[11px]">
          {[['Today', c.change], ['7 days', 6.08], ['30 days', 27.1], ['90 days', -19.84], ['180 days', 116.4]].map(([k, v]) => (
            <div key={k as string} className="rounded-xl bg-surface py-2"><div className="text-faint">{k}</div><div className={cx('tnum font-semibold', (v as number) >= 0 ? 'text-up' : 'text-down')}>{(v as number) >= 0 ? '+' : ''}{fmt(v as number)}%</div></div>
          ))}
        </div>
        <h2 className="mt-6 text-[17px] font-semibold">About {c.name}</h2>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">Sector: {c.sector}. 24h volume {c.vol} USDT. Prices in this prototype are fixed demo values.</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-20 flex gap-2 bg-gradient-to-t from-bg via-bg to-transparent px-4 pt-6 pb-10">
        <Button block onClick={() => { d({ t: 'tradeSym', sym }); d({ t: 'tab', tab: 'trade' }) }}>Buy</Button>
        <Button block variant="secondary" onClick={() => d({ t: 'toast', msg: 'Share sheet opens here' })}><Share2 size={16} />Share</Button>
      </div>
    </div>
  )
}

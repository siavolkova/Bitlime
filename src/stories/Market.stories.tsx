import type { Meta, StoryObj } from '@storybook/react-vite'
import { Candles, Card, Change, CheckCircle, CoinIcon, RiskBadge, Sparkline } from '../ui'
import { COINS, fmtPrice } from '../lib/data'

const meta = { title: 'Components/Market data', component: Change } satisfies Meta<typeof Change>
export default meta
type S = StoryObj<typeof meta>

export const PriceChange: S = { args: { v: 2.18, solid: true } }
export const PriceChangeDown: S = { args: { v: -1.27, solid: true } }

export const PairRow: S = {
  args: { v: 0 },
  render: () => (
    <Card className="divide-y divide-line/70 px-3">
      {COINS.slice(0, 4).concat(COINS.filter((c) => c.risk)).map((c) => (
        <div key={c.sym} className="flex items-center gap-3 py-3">
          <CoinIcon sym={c.sym} color={c.color} />
          <div className="flex-1"><div className="flex items-center gap-1.5 font-semibold">{c.sym}<span className="text-[12px] font-normal text-faint">/ USDT</span>{c.risk && <RiskBadge />}</div><div className="text-[12px] text-faint">Vol {c.vol} USDT</div></div>
          <Sparkline seed={c.sym} up={c.change >= 0} w={56} h={24} />
          <div className="w-[88px] text-right"><div className="tnum font-semibold">{fmtPrice(c.price)}</div><Change v={c.change} solid /></div>
        </div>
      ))}
    </Card>
  ),
}
export const StarterPairSelection: S = {
  args: { v: 0 },
  render: () => (
    <div className="space-y-2">
      {['BTC', 'ETH'].map((s, i) => { const c = COINS.find((x) => x.sym === s)!; return (
        <div key={s} className={`flex items-center gap-3 rounded-2xl p-3 ${i === 0 ? 'bg-elevated ring-1 ring-lime/40' : 'bg-surface'}`}><CoinIcon sym={s} color={c.color} size={34} /><span className="flex-1 font-semibold">{s}</span><CheckCircle on={i === 0} /></div>
      ) })}
    </div>
  ),
}
export const CandleChart: S = { args: { v: 0 }, render: () => <Card className="p-2"><Candles seed="BTC1h" /></Card> }

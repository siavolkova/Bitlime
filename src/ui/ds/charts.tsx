import { candles as mkCandles, series } from '../../lib/data'

/* Charts drawn in the screens. All take a seed so stories and screens stay stable. */

const UP = 'var(--color-up)', DOWN = 'var(--color-down)', LIME = 'var(--color-lime)'

/* Area under a line: coin cards (soft) and sparklines (line) */
export function Sparkline({ seed, up, w = 140, h = 48, tone = 'line' }: { seed: string; up: boolean; w?: number; h?: number; tone?: 'line' | 'soft' }) {
  const d = series(seed, 40, up ? 1 : -1)
  const mn = Math.min(...d), mx = Math.max(...d)
  const pts = d.map((v, i) => [(i / (d.length - 1)) * w, h - ((v - mn) / (mx - mn || 1)) * (h - 6) - 3])
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('')
  const col = tone === 'soft' ? (up ? '#8FA86A' : '#B26E57') : up ? UP : DOWN
  const id = `sp${seed}${up}${tone}`
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden className="block">
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={col} stopOpacity={tone === 'soft' ? 0.55 : 0.3} /><stop offset="1" stopColor={col} stopOpacity={tone === 'soft' ? 0.15 : 0} /></linearGradient></defs>
      <path d={`${line}L${w},${h}L0,${h}Z`} fill={`url(#${id})`} />
      {tone === 'line' && <path d={line} fill="none" stroke={col} strokeWidth="1.6" />}
    </svg>
  )
}

/* Balance over time, lime line with min/max labels */
export function AreaChart({ seed, w = 320, h = 100 }: { seed: string; w?: number; h?: number }) {
  const d = series(seed, 36, 1)
  const mn = Math.min(...d), mx = Math.max(...d)
  const pts = d.map((v, i) => [(i / (d.length - 1)) * w, h - ((v - mn) / (mx - mn)) * (h - 20) - 10])
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('')
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Balance chart">
      <defs><linearGradient id={`a${seed}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#D5F24D" stopOpacity=".25" /><stop offset="1" stopColor="#D5F24D" stopOpacity="0" /></linearGradient></defs>
      <path d={`${line}L${w},${h}L0,${h}Z`} fill={`url(#a${seed})`} />
      <path d={line} fill="none" stroke={LIME} strokeWidth="1.6" />
    </svg>
  )
}

/* Candles with a moving average and volume bars */
export function Candles({ seed, w = 342, h = 200, volume = true }: { seed: string; w?: number; h?: number; volume?: boolean }) {
  const cs = mkCandles(seed, 36)
  const ph = volume ? h * 0.72 : h
  const mn = Math.min(...cs.map((c) => c.lo)), mx = Math.max(...cs.map((c) => c.hi))
  const y = (v: number) => ph - ((v - mn) / (mx - mn)) * (ph - 10) - 5
  const bw = w / cs.length
  const ma = cs.map((_, i) => cs.slice(Math.max(0, i - 6), i + 1).reduce((t, c) => t + c.c, 0) / Math.min(i + 1, 7))
  const vmax = Math.max(...cs.map((c) => Math.abs(c.c - c.o) + (c.hi - c.lo)))
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Price chart">
      {[0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2={w} y1={ph * f} y2={ph * f} stroke="var(--color-line)" strokeDasharray="2 4" />)}
      {cs.map((c, i) => {
        const up = c.c >= c.o, x = i * bw + bw / 2, col = up ? UP : DOWN
        const vh = ((Math.abs(c.c - c.o) + (c.hi - c.lo)) / vmax) * (h - ph - 6)
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={y(c.hi)} y2={y(c.lo)} stroke={col} />
            <rect x={x - bw * 0.32} width={bw * 0.64} y={y(Math.max(c.o, c.c))} height={Math.max(1.5, Math.abs(y(c.o) - y(c.c)))} fill={col} rx="1" />
            {volume && <rect x={x - bw * 0.32} width={bw * 0.64} y={h - vh} height={vh} fill={col} opacity=".7" />}
          </g>
        )
      })}
      <path d={ma.map((v, i) => `${i ? 'L' : 'M'}${(i * bw + bw / 2).toFixed(1)},${y(v).toFixed(1)}`).join('')} fill="none" stroke={LIME} strokeWidth="1.4" />
    </svg>
  )
}

/* Asset split ring */
export function Donut({ parts, size = 92, colors = ['#D5F24D', '#7B83F0', '#F2A93B', '#4FC3F7', '#8C93AE'], stroke = 14 }: { parts: number[]; size?: number; colors?: string[]; stroke?: number }) {
  const r = (size - stroke) / 2, C = 2 * Math.PI * r, total = parts.reduce((a, b) => a + b, 0)
  let off = 0
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Asset distribution" className="-rotate-90">
      {parts.map((p, i) => {
        const len = Math.max((p / total) * C, 1.5), el = <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={colors[i % colors.length]} strokeWidth={stroke} strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-off} />
        off += len
        return el
      })}
    </svg>
  )
}

/* Fear & Greed gauge */
export function Gauge({ value, label = 'Greed', size = 92 }: { value: number; label?: string; size?: number }) {
  const r = size / 2 - 6, cx = size / 2, cy = size / 2 + 6
  const arc = (a0: number, a1: number) => { const p = (a: number) => [cx + r * Math.cos(Math.PI * (1 - a)), cy - r * Math.sin(Math.PI * (1 - a))]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1}` }
  return (
    <svg width={size} height={size * 0.7} viewBox={`0 0 ${size} ${size * 0.7}`} role="img" aria-label={`Fear and greed ${value}`}>
      <path d={arc(0, 1)} stroke="var(--color-elevated)" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d={arc(0, value / 100)} stroke={LIME} strokeWidth="7" fill="none" strokeLinecap="round" />
      <text x={cx} y={cy - 4} textAnchor="middle" fill="currentColor" fontSize="18" fontWeight="600">{value}</text>
      <text x={cx} y={cy + 9} textAnchor="middle" fill="var(--color-muted)" fontSize="8">{label}</text>
    </svg>
  )
}

/* Rise / fall split bar */
export function SplitBar({ left, right, leftLabel = 'Rise', rightLabel = 'Fall' }: { left: number; right: number; leftLabel?: string; rightLabel?: string }) {
  const p = (left / (left + right)) * 100
  return (
    <div>
      <div className="flex h-1.5 gap-1"><span className="rounded-full bg-up" style={{ width: `${p}%` }} /><span className="flex-1 rounded-full bg-down" /></div>
      <div className="mt-2 flex justify-between text-[11px]"><span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-up" /><span className="text-muted">{leftLabel}</span>{left}</span><span className="flex items-center gap-1.5">{right}<span className="text-muted">{rightLabel}</span><span className="h-1.5 w-1.5 rounded-full bg-down" /></span></div>
    </div>
  )
}

/* Buy / sell pressure bar under the order book */
export function BookRatio({ buy }: { buy: number }) {
  return (
    <div className="flex items-center gap-1.5 text-[9px] font-semibold">
      <span className="text-up">{buy}%</span>
      <div className="flex h-1 flex-1 gap-0.5"><span className="rounded-full bg-up" style={{ width: `${buy}%` }} /><span className="flex-1 rounded-full bg-down" /></div>
      <span className="text-down">{100 - buy}% S</span>
    </div>
  )
}

/* Flow of funds: one ring per order size, green buy / orange sell, net inflow in the centre */
export function FlowRings({ rings, net, size = 150 }: { rings: { buy: number }[]; net: string; size?: number }) {
  const sw = 9, gap = 5
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Flow of funds">
      {rings.map((rg, i) => {
        const r = size / 2 - sw / 2 - i * (sw + gap), C = 2 * Math.PI * r, b = (rg.buy / 100) * C
        return (
          <g key={i} transform={`rotate(-90 ${size / 2} ${size / 2})`}>
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={UP} strokeWidth={sw} strokeDasharray={`${b - 2} ${C - b + 2}`} />
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={DOWN} strokeWidth={sw} strokeDasharray={`${C - b - 2} ${b + 2}`} strokeDashoffset={-b} />
          </g>
        )
      })}
      <text x={size / 2} y={size / 2 - 3} textAnchor="middle" fill="var(--color-muted)" fontSize="8">Net inflow</text>
      <text x={size / 2} y={size / 2 + 10} textAnchor="middle" fill={net.startsWith('-') ? DOWN : UP} fontSize="11" fontWeight="600">{net}</text>
    </svg>
  )
}

/* Net flow of large orders: bars above or below zero */
export function NetFlowBars({ values, w = 300, h = 110 }: { values: number[]; w?: number; h?: number }) {
  const mx = Math.max(...values.map(Math.abs)), bw = w / values.length, z = h * 0.3
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Net flow">
      <line x1="0" x2={w} y1={z} y2={z} stroke="var(--color-line)" />
      {values.map((v, i) => { const bh = (Math.abs(v) / mx) * (h - z - 8); return <rect key={i} x={i * bw + bw * 0.3} width={bw * 0.4} y={v < 0 ? z : z - bh} height={bh} fill={v < 0 ? DOWN : UP} rx="1" /> })}
    </svg>
  )
}

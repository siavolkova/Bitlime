// Demo market data. Prices are static so the prototype behaves the same every time.

export type Coin = {
  sym: string
  name: string
  price: number
  change: number // 24h, %
  vol: string
  color: string
  risk?: boolean
  sector: 'Layer 1' | 'Solana' | 'Meme' | 'AI' | 'Payments' | 'RWA'
}

export const COINS: Coin[] = [
  { sym: 'BTC', name: 'Bitcoin', price: 100965, change: 0.38, vol: '1.24B', color: '#F7931A', sector: 'Layer 1' },
  { sym: 'ETH', name: 'Ethereum', price: 3329.35, change: 0.92, vol: '612.40M', color: '#8C8CF5', sector: 'Layer 1' },
  { sym: 'SOL', name: 'Solana', price: 204.0, change: -1.27, vol: '198.73M', color: '#14F195', sector: 'Solana' },
  { sym: 'CAT', name: 'Simon’s Cat', price: 0.03512, change: 58.83, vol: '249.85K', color: '#F2B84B', risk: true, sector: 'Meme' },
  { sym: 'TAO', name: 'Bittensor', price: 412.36, change: 0.04, vol: '6.04M', color: '#CFD3E6', sector: 'AI' },
  { sym: 'CHESS', name: 'Tranchess', price: 0.31247, change: 2.93, vol: '14.57M', color: '#000', sector: 'Layer 1' },
  { sym: 'TAC', name: 'TAC', price: 0.011083, change: -1.06, vol: '19.30M', color: '#A23BD1', sector: 'Layer 1' },
  { sym: 'PUMP', name: 'Pump.fun', price: 0.03245, change: -3.71, vol: '19.30M', color: '#5BE39B', risk: true, sector: 'Solana' },
  { sym: 'DOT', name: 'Polkadot', price: 3.621, change: 16.66, vol: '19.30M', color: '#E6007A', sector: 'Layer 1' },
  { sym: 'ORDI', name: 'ORDI', price: 6.355, change: 40.2, vol: '19.30M', color: '#F2C200', sector: 'Meme' },
  { sym: '0G', name: '0G', price: 3.842, change: -0.16, vol: '8.11M', color: '#7B3FE4', risk: true, sector: 'AI' },
  { sym: '1000CHEEMS', name: 'Cheems', price: 0.0415, change: 3.42, vol: '4.70M', color: '#C8954B', risk: true, sector: 'Meme' },
  { sym: 'ADA', name: 'Cardano', price: 0.8315, change: 2.18, vol: '61.09M', color: '#3468D1', sector: 'Layer 1' },
  { sym: 'AAVE', name: 'Aave', price: 372.362, change: 0.16, vol: '42.30M', color: '#9C8CF5', risk: true, sector: 'RWA' },
  { sym: 'TON', name: 'Toncoin', price: 5.82, change: 2.14, vol: '84.20M', color: '#0098EA', sector: 'Layer 1' },
  { sym: 'USDC', name: 'USD Coin', price: 1.0, change: 0.0, vol: '402.11M', color: '#2775CA', sector: 'Payments' },
]

export const coin = (sym: string) => COINS.find((c) => c.sym === sym)!

// Beginner-safe starter pairs (no memecoins by default)
export const STARTER = ['BTC', 'SOL', '0G', '1000CHEEMS', 'ADA', 'AAVE']
// Quotes exactly as on the Starter pairs screen in Figma
export const STARTER_QUOTE: Record<string, [string, number]> = { BTC: ['100,965.0', 0.66], SOL: ['208.081', 1.06], '0G': ['3.842', -0.16], '1000CHEEMS': ['0.0415', 3.42], ADA: ['0.8315', 2.18], AAVE: ['372.362', 0.16] }

export type Network = { id: string; name: string; fee: string; min: string; arrival: string; conf: number; recommended?: boolean }

export const NETWORKS: Record<string, Network[]> = {
  USDT: [
    { id: 'trc20', name: 'Tron (TRC20)', fee: '1 USDT', min: '0.01 USDT', arrival: '≈ 1 min', conf: 1, recommended: true },
    { id: 'bep20', name: 'BNB Smart Chain (BEP20)', fee: '0.29 USDT', min: '0.00001 USDT', arrival: '≈ 1 min', conf: 15 },
    { id: 'apt', name: 'Aptos', fee: '0.02 USDT', min: '0.01 USDT', arrival: '≈ 1 min', conf: 1 },
    { id: 'erc20', name: 'Ethereum (ERC20)', fee: '3.10 USDT', min: '0.001 USDT', arrival: '≈ 2 min', conf: 6 },
  ],
}
export const networksFor = (sym: string): Network[] =>
  NETWORKS[sym] ?? [
    { id: 'native', name: `${coin(sym)?.name ?? sym} network`, fee: 'network fee', min: `0.001 ${sym}`, arrival: '≈ 5 min', conf: 12, recommended: true },
  ]

export const DEPOSIT_COINS = ['USDT', 'BTC', 'ETH', 'SOL', 'TON', 'USDC', 'BNB', 'A8', 'AABL', 'AAL', 'AARK', 'AAVE', 'ABBC']
const EXTRA: Record<string, string> = { USDT: 'Tether', BNB: 'BNB', A8: 'Ancient8', AABL: 'AABL', AAL: 'AutoAir AI', AARK: 'Aark', ABBC: 'ABBC Coin' }
export const coinMeta = (sym: string) => ({ sym, name: coin(sym)?.name ?? EXTRA[sym] ?? sym, color: coin(sym)?.color ?? '#26A17B' })

export type Stake = { sym: string; apr: number; unstake: string }
export const STAKES: Stake[] = [
  { sym: 'SOL', apr: 6.8, unstake: '~2 days' },
  { sym: 'ETH', apr: 3.1, unstake: 'variable, ~5 days now' },
  { sym: 'TON', apr: 4.2, unstake: '~36 h' },
  { sym: 'DOT', apr: 11.5, unstake: '28 days' },
]

export const fmt = (n: number, d = 2) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
export const fmtPrice = (p: number) => (p >= 1000 ? fmt(p, 2) : p >= 1 ? fmt(p, 3) : fmt(p, 5))

// Deterministic pseudo-random series for charts
export function series(seed: string, n = 48, drift = 0) {
  let s = [...seed].reduce((a, c) => a + c.charCodeAt(0), 7)
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
  const out: number[] = []
  let v = 100
  for (let i = 0; i < n; i++) {
    v += (r() - 0.48 + drift / 50) * 3
    out.push(v)
  }
  return out
}

export function candles(seed: string, n = 40) {
  const base = series(seed, n + 1, 0.6)
  return base.slice(1).map((c, i) => {
    const o = base[i]
    const hi = Math.max(o, c) + Math.abs(c - o) * 0.6 + 0.4
    const lo = Math.min(o, c) - Math.abs(c - o) * 0.6 - 0.4
    return { o, c, hi, lo }
  })
}

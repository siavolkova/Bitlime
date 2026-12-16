import { createContext, useContext, useReducer, type ReactNode } from 'react'
import { coin } from './data'

export type Tab = 'home' | 'markets' | 'trade' | 'earn' | 'assets'
export type Route =
  | { name: Tab }
  | { name: 'signup' }
  | { name: 'verify' }
  | { name: 'verifyDoc' }
  | { name: 'verifyReview' }
  | { name: 'method' }
  | { name: 'selectCoin' }
  | { name: 'address'; sym: string; network: string }
  | { name: 'credited'; sym: string; amount: number; network: string }
  | { name: 'pair'; sym: string }
  | { name: 'stake'; sym: string }
  | { name: 'lesson'; id: 'what' | 'networks' }

export type Stage = 'guest' | 'registered' | 'review' | 'verified'
export type Order = { id: number; sym: string; side: 'buy' | 'sell'; qty: number; price: number; usdt: number; demo: boolean }
export type Position = { sym: string; amount: number; status: 'Activating' | 'Active' }

export type State = {
  stack: Route[]
  stage: Stage
  email: string
  spot: Record<string, number>
  demoMode: boolean
  demo: { usdt: number; hold: Record<string, number> }
  orders: Order[]
  favorites: string[]
  hidden: boolean
  positions: Position[]
  seen: string[] // first-time tips already shown
  lessons: string[]
  toast: string | null
  tradeSym: string
}

const initial: State = {
  stack: [{ name: 'home' }],
  stage: 'guest',
  email: '',
  spot: {},
  demoMode: false,
  demo: { usdt: 1000, hold: {} },
  orders: [],
  favorites: ['BTC', 'SOL', 'ADA'],
  hidden: false,
  positions: [],
  seen: [],
  lessons: [],
  toast: null,
  tradeSym: 'BTC',
}

type Action =
  | { t: 'push'; r: Route }
  | { t: 'pop' }
  | { t: 'tab'; tab: Tab }
  | { t: 'reset'; r: Route }
  | { t: 'signup'; email: string }
  | { t: 'submitKyc' }
  | { t: 'approveKyc' }
  | { t: 'deposit'; sym: string; amount: number }
  | { t: 'demo'; on: boolean }
  | { t: 'order'; o: Omit<Order, 'id'> }
  | { t: 'fav'; sym: string }
  | { t: 'hide' }
  | { t: 'stake'; sym: string; amount: number }
  | { t: 'activate' }
  | { t: 'seen'; id: string }
  | { t: 'lesson'; id: string }
  | { t: 'toast'; msg: string | null }
  | { t: 'restart' }
  | { t: 'tradeSym'; sym: string }

function reducer(s: State, a: Action): State {
  switch (a.t) {
    case 'push': return { ...s, stack: [...s.stack, a.r] }
    case 'pop': return s.stack.length > 1 ? { ...s, stack: s.stack.slice(0, -1) } : s
    case 'tab': return { ...s, stack: [{ name: a.tab }] }
    case 'reset': return { ...s, stack: [a.r] }
    case 'signup': return { ...s, stage: 'registered', email: a.email, stack: [{ name: 'home' }], toast: 'Account created' }
    case 'submitKyc': return { ...s, stage: 'review' }
    case 'approveKyc': return s.stage === 'review' ? { ...s, stage: 'verified', toast: 'Identity verified. Deposits are unlocked' } : s
    case 'deposit': return { ...s, spot: { ...s.spot, [a.sym]: (s.spot[a.sym] ?? 0) + a.amount } }
    case 'demo': return { ...s, demoMode: a.on }
    case 'order': {
      const o = { ...a.o, id: Date.now() }
      if (o.demo) {
        const hold = { ...s.demo.hold, [o.sym]: (s.demo.hold[o.sym] ?? 0) + (o.side === 'buy' ? o.qty : -o.qty) }
        return { ...s, demo: { usdt: s.demo.usdt + (o.side === 'buy' ? -o.usdt : o.usdt), hold }, orders: [o, ...s.orders] }
      }
      const spot = { ...s.spot, USDT: (s.spot.USDT ?? 0) + (o.side === 'buy' ? -o.usdt : o.usdt), [o.sym]: (s.spot[o.sym] ?? 0) + (o.side === 'buy' ? o.qty : -o.qty) }
      return { ...s, spot, orders: [o, ...s.orders] }
    }
    case 'fav': return { ...s, favorites: s.favorites.includes(a.sym) ? s.favorites.filter((x) => x !== a.sym) : [...s.favorites, a.sym] }
    case 'hide': return { ...s, hidden: !s.hidden }
    case 'stake': {
      const spot = { ...s.spot, [a.sym]: (s.spot[a.sym] ?? 0) - a.amount }
      return { ...s, spot, positions: [{ sym: a.sym, amount: a.amount, status: 'Activating' }, ...s.positions] }
    }
    case 'activate': return { ...s, positions: s.positions.map((p) => ({ ...p, status: 'Active' })) }
    case 'seen': return s.seen.includes(a.id) ? s : { ...s, seen: [...s.seen, a.id] }
    case 'lesson': return s.lessons.includes(a.id) ? s : { ...s, lessons: [...s.lessons, a.id] }
    case 'toast': return { ...s, toast: a.msg }
    case 'restart': return initial
    case 'tradeSym': return { ...s, tradeSym: a.sym }
  }
}

const Ctx = createContext<{ s: State; d: (a: Action) => void } | null>(null)
export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, d] = useReducer(reducer, initial)
  return <Ctx.Provider value={{ s, d }}>{children}</Ctx.Provider>
}
export const useStore = () => useContext(Ctx)!

// Spot balance in USD
export const spotUsd = (s: State) =>
  Object.entries(s.spot).reduce((t, [k, v]) => t + v * (k === 'USDT' ? 1 : coin(k)?.price ?? 0), 0)
export const stakedUsd = (s: State) => s.positions.reduce((t, p) => t + p.amount * (coin(p.sym)?.price ?? 0), 0)
export const demoUsd = (s: State) =>
  s.demo.usdt + Object.entries(s.demo.hold).reduce((t, [k, v]) => t + v * (coin(k)?.price ?? 0), 0)

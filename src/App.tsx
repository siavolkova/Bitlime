import { AnimatePresence, motion } from 'motion/react'
import { Check, RotateCcw } from 'lucide-react'
import { StoreProvider, useStore, type Route, type Tab } from './lib/store'
import { StatusBar, TabBar, Toast, cx } from './ui'
import { Home } from './screens/Home'
import { SignUp, VerifyDoc, VerifyIntro, VerifyReview } from './screens/Onboarding'
import { Address, Credited, Method, SelectCoin } from './screens/Deposit'
import { Markets, Pair, Trade } from './screens/Trade'
import { Assets, Earn, Lesson, Stake } from './screens/Wallet'

const TABS: Tab[] = ['home', 'markets', 'trade', 'earn', 'assets']
const isTab = (r: Route): r is { name: Tab } => (TABS as string[]).includes(r.name)

function Screen({ r }: { r: Route }) {
  switch (r.name) {
    case 'home': return <Home />
    case 'markets': return <Markets />
    case 'trade': return <Trade />
    case 'earn': return <Earn />
    case 'assets': return <Assets />
    case 'signup': return <SignUp />
    case 'verify': return <VerifyIntro />
    case 'verifyDoc': return <VerifyDoc />
    case 'verifyReview': return <VerifyReview />
    case 'method': return <Method />
    case 'selectCoin': return <SelectCoin />
    case 'address': return <Address sym={r.sym} network={r.network} />
    case 'credited': return <Credited sym={r.sym} amount={r.amount} network={r.network} />
    case 'pair': return <Pair sym={r.sym} />
    case 'stake': return <Stake sym={r.sym} />
    case 'lesson': return <Lesson id={r.id} />
  }
}

function Phone() {
  const { s, d } = useStore()
  const top = s.stack[s.stack.length - 1]
  const tab = isTab(top) ? top.name : null
  const key = s.stack.length + ':' + JSON.stringify(top)
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg pt-[env(safe-area-inset-top)] md:pt-0">
      <StatusBar />
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div key={key} className={cx('absolute inset-0', tab ? 'no-scrollbar overflow-y-auto' : '')}
            initial={{ opacity: 0, x: tab ? 0 : 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22, ease: 'easeOut' }}>
            <Screen r={top} />
          </motion.div>
        </AnimatePresence>
      </div>
      {tab && <TabBar active={tab} onChange={(t) => d({ t: 'tab', tab: t })} />}
      <div className="pointer-events-none absolute bottom-2 left-1/2 z-50 h-1 w-32 -translate-x-1/2 rounded-full bg-ink/80" />
      <Toast msg={s.toast} onDone={() => d({ t: 'toast', msg: null })} />
    </div>
  )
}

/* ---------- Desktop guide: what to try, progress, links ---------- */
function Guide() {
  const { s, d } = useStore()
  const steps = [
    { t: 'See the account before signing up', done: true },
    { t: 'Create an account', done: s.stage !== 'guest' },
    { t: 'Verify identity', done: s.stage === 'verified' },
    { t: 'Try a demo trade', done: s.orders.some((o) => o.demo) },
    { t: 'Make a first deposit', done: Object.keys(s.spot).length > 0 },
    { t: 'First real trade or stake', done: s.orders.some((o) => !o.demo) || s.positions.length > 0 },
  ]
  return (
    <aside className="max-w-[340px] text-ink">
      <div className="flex items-center gap-2 text-[15px] font-bold"><span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-bg">+</span>Bitlime</div>
      <h1 className="mt-6 text-[40px] leading-[1.02] font-semibold tracking-tight">Easy to start.<br /><span className="text-lime">Nothing left out.</span></h1>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">Interactive prototype of a crypto app for first-time investors. Walk the beginner path from the first screen to the first trade.</p>
      <ol className="mt-7 space-y-3">
        {steps.map((x, i) => (
          <li key={x.t} className="flex items-center gap-3 text-[14px]">
            <span className={cx('grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold', x.done ? 'bg-lime text-bg' : 'bg-surface text-muted')}>{x.done ? <Check size={13} strokeWidth={3} /> : i + 1}</span>
            <span className={x.done ? 'text-muted line-through decoration-1' : ''}>{x.t}</span>
          </li>
        ))}
      </ol>
      <button onClick={() => d({ t: 'restart' })} className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-muted hover:text-ink"><RotateCcw size={14} />Start over</button>
      <div className="mt-8 flex flex-wrap gap-2 text-[13px] font-semibold">
        <a className="rounded-full bg-surface px-4 py-2 hover:bg-elevated" href="https://designportfoliov2-pink.vercel.app/bitlime.html">Case study</a>
        <a className="rounded-full bg-surface px-4 py-2 hover:bg-elevated" href="./storybook/">Storybook</a>
        <a className="rounded-full bg-surface px-4 py-2 hover:bg-elevated" href="https://github.com/siavolkova/Bitlime">GitHub</a>
      </div>
      <p className="mt-6 text-[12px] text-faint">Demo data only. Nothing you enter leaves the browser.</p>
    </aside>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-full bg-[radial-gradient(900px_600px_at_80%_10%,rgba(43,80,230,.28),transparent_60%),radial-gradient(700px_500px_at_10%_90%,rgba(213,242,77,.07),transparent_60%)] md:flex md:items-center md:justify-center md:gap-20 md:p-8">
        <div className="hidden md:block"><Guide /></div>
        <div className="h-[100dvh] md:h-[844px] md:w-[390px] md:shrink-0 md:overflow-hidden md:rounded-[54px] md:shadow-[0_0_0_10px_#1b1f2c,0_0_0_11px_#3a4152,0_40px_120px_rgba(0,0,0,.6)]">
          <Phone />
        </div>
      </div>
    </StoreProvider>
  )
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button, Sheet, TabBar, Tip } from '../ui'

const meta = { title: 'Components/Overlays', component: Tip } satisfies Meta<typeof Tip>
export default meta
type S = StoryObj<typeof meta>

export const FirstTimeTip: S = {
  args: { step: 'Tip 1 of 3', title: 'Market order', children: 'Buys right now at the best available price. You see roughly how much you’ll pay before you tap Buy.', onNext: () => {}, onSkip: () => {} },
}
export const LockWarning: S = {
  args: { step: 'First stake', title: 'Your SOL will be locked', children: 'While staked and for ~2 days after you unstake, you can’t sell or send it.', onNext: () => {}, next: 'Got it' },
}
export const BottomSheet: S = {
  args: { title: '', children: '', onNext: () => {} },
  render: () => {
    const [open, setOpen] = useState(true)
    return (
      <div className="relative h-[520px] overflow-hidden rounded-[28px] bg-bg">
        <div className="p-4"><Button block onClick={() => setOpen(true)}>Open sheet</Button></div>
        <Sheet open={open} onClose={() => setOpen(false)} title="Select a network">
          <div className="rounded-2xl bg-elevated p-4 text-[14px]"><b>Tron (TRC20)</b> <span className="rounded bg-lime px-1.5 text-[10px] font-bold text-bg">Recommended</span><div className="mt-2 text-[12px] text-muted">Min. deposit &gt; 0.01 USDT · ≈ 1 min</div></div>
        </Sheet>
      </div>
    )
  },
}
export const NavigationTabBar: S = {
  args: { title: '', children: '', onNext: () => {} },
  render: () => {
    const [t, setT] = useState<'home' | 'markets' | 'trade' | 'earn' | 'assets'>('home')
    return <div className="relative h-28 rounded-[28px] bg-bg"><TabBar active={t} onChange={setT} /></div>
  },
}

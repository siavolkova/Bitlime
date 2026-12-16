import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Button, PairRow, SelectPairRow } from '../ui/ds'
import { Stack, coin } from './_helpers'

const meta = {
  title: 'Cards/Pair row',
  component: PairRow,
  args: { base: 'BTC', quote: 'USDT', volume: '1.24B', price: '100,965.00', change: 0.38, showChange: true, risk: false, icon: coin('BTC') },
  argTypes: { icon: { control: false }, base: { control: 'select', options: ['BTC', 'ETH', 'SOL', 'CAT', 'TAO', 'PUMP'] } },
  parameters: { docs: { description: { component: 'Market row. Coin, quote, volume, price and change are props; the change pill turns green or orange by sign and can be switched off.' } } },
  render: (a) => <PairRow {...a} icon={coin(String(a.base))} />,
} satisfies Meta<typeof PairRow>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = {}

export const Variants: S = {
  render: () => (
    <div className="divide-y divide-white/[.07] rounded-[24px] bg-surface px-4">
      <PairRow icon={coin('BTC')} base="BTC" volume="1.24B" price="100,965.00" change={0.38} />
      <PairRow icon={coin('SOL')} base="SOL" volume="198.73M" price="204.00" change={-1.27} />
      <PairRow icon={coin('CAT')} base="CAT" volume="249.85K" price="0.03512" change={58.83} risk />
      <PairRow icon={coin('ETH')} base="ETH" volume="612.40M" price="3,329.35" change={0.92} showChange={false} />
    </div>
  ),
}

export const StarterPair: S = {
  name: 'Selectable pair',
  parameters: { docs: { description: { story: 'Starter pairs before sign-up: tap the row to add it to favorites. Selected rows get a lime outline and a lime check.' } } },
  render: () => {
    const [sel, setSel] = useState<string[]>(['BTC', 'SOL'])
    const t = (s: string) => setSel(sel.includes(s) ? sel.filter((x) => x !== s) : [...sel, s])
    return (
      <Stack gap="gap-2">
        <SelectPairRow icon={coin('BTC')} base="BTC" price="100,965.0" change={0.66} selected={sel.includes('BTC')} onToggle={() => t('BTC')} />
        <SelectPairRow icon={coin('SOL')} base="SOL" price="208.081" change={1.06} selected={sel.includes('SOL')} onToggle={() => t('SOL')} />
        <SelectPairRow icon={coin('0G')} base="0G" price="3.842" change={-0.16} risk selected={sel.includes('0G')} onToggle={() => t('0G')} />
        <Button block className="mt-3">Add {sel.length} to favorites</Button>
      </Stack>
    )
  },
}

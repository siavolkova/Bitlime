import type { Meta, StoryObj } from '@storybook/react-vite'

import { AssetCard, PositionRow, StakeRow } from '../ui/ds'
import { Stack, coin } from './_helpers'

const meta = { title: 'Cards/Earn and assets' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Earn: S = {
  render: () => (
    <Stack gap="gap-3">
      <PositionRow icon={coin('ETH', 32)} amount="0.36 ETH" sub="3.1% APR · rewards +0.0021 ETH" status="active" />
      <PositionRow icon={coin('SOL', 32)} amount="10 SOL" sub="6.8% APR · rewards +0 SOL" status="activating" />
      <div className="rounded-[24px] bg-surface px-4"><StakeRow icon={coin('SOL', 32)} sym="SOL" name="Solana" apr={6.8} unstake="~2 days" /><StakeRow icon={coin('DOT', 32)} sym="DOT" name="Polkadot" apr={11.5} unstake="28 days" /></div>
    </Stack>
  ),
}

export const Asset: S = { name: 'Asset card', render: () => <AssetCard icon={coin('BTC', 32)} sym="BTC" name="Bitcoin" amount="0.06021483" usd="6,079.59 $" pnl="+108.67 $ (+1.82%)" avg="94,210.55 $" /> }

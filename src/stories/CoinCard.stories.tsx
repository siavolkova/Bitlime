import type { Meta, StoryObj } from '@storybook/react-vite'

import { CoinCard, CoinTile } from '../ui/ds'
import { Stack, coin } from './_helpers'

const meta = { title: 'Cards/Coin card' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Coins: S = {
  name: 'Coin card with chart',
  parameters: { docs: { description: { story: 'Horizontal cards on Home. The chart colour follows the change: green when up, orange when down. Popular coin tile (no chart) is on the Data tab.' } } },
  render: () => (
    <Stack>
      <div className="flex gap-3 overflow-x-auto"><CoinCard sym="BTC" name="Bitcoin" icon={coin('BTC', 28)} price="100,965.00" change={0.38} /><CoinCard sym="SOL" name="Solana" icon={coin('SOL', 28)} price="204.00" change={-1.27} seed="SOL2" /></div>
      <div className="grid grid-cols-3 gap-2"><CoinTile sym="BTC" icon={coin('BTC', 20)} price="100,965.0" change={0.38} /><CoinTile sym="ETH" icon={coin('ETH', 20)} price="3,329.35" change={0.92} /><CoinTile sym="SOL" icon={coin('SOL', 20)} price="204.00" change={-1.27} /></div>
    </Stack>
  ),
}

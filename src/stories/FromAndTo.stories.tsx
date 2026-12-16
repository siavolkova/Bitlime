import type { Meta, StoryObj } from '@storybook/react-vite'

import { SwapButton, SwapSide, TokenSelect } from '../ui/ds'
import { Note, Stack, coin } from './_helpers'

const meta = { title: 'Inputs/From and to' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Swap: S = {
  name: 'From / To',
  parameters: { docs: { description: { story: 'Conversion and Transfer. Each side has a coin or account picker; the round button swaps them.' } } },
  render: () => (
    <Stack>
      <div>
        <SwapSide side="From" available="Available: 10,214.37 USDT" onMax={() => {}} picker={<TokenSelect icon={coin('USDT', 28)} label="USDT" />} value="500" />
        <SwapButton />
        <SwapSide side="To" picker={<TokenSelect icon={coin('BTC', 28)} label="BTC" />} value="0.004952" />
      </div>
      <Note used="Error · amount below the minimum">
        <div>
          <SwapSide side="From" available="Available: 10,214.37 USDT" onMax={() => {}} picker={<TokenSelect icon={coin('USDT', 28)} label="USDT" />} value="2" error="Minimum amount is 5 USDT" />
          <SwapButton />
          <SwapSide side="To" picker={<TokenSelect icon={coin('BTC', 28)} label="BTC" />} value="0.0000198" approx />
        </div>
      </Note>
    </Stack>
  ),
}

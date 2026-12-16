import type { Meta, StoryObj } from '@storybook/react-vite'

import { TradeField } from '../ui/ds'
import { Stack } from './_helpers'

const meta = { title: 'Inputs/Trade fields' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Trade: S = {
  name: 'Trade fields',
  parameters: { docs: { description: { story: 'Compact fields of the trade form: label inside, unit on the right. Focus is drawn when a tip points at the field.' } } },
  render: () => (
    <div className="w-[170px]">
      <Stack gap="gap-2">
        <TradeField label="Purchase price (USDT)" value="100,952.49" suffixButton={<span className="grid h-10 w-10 place-items-center rounded-[12px] bg-surface text-[11px] font-semibold">BBO</span>} />
        <TradeField label="Purchase price (USDT)" value="100,952.49" state="focus" />
        <TradeField placeholder="Quantity" unit="BTC" />
        <TradeField placeholder="Order volume" unit="USDT" />
      </Stack>
    </div>
  ),
}

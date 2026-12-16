import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, DetailRows } from '../ui/ds'

const meta = { title: 'Overlays/Bottom sheet' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const ConfirmSheet: S = {
  name: 'Bottom sheet',
  parameters: { docs: { description: { story: 'Shown here without the dimmed screen behind it. Confirmation of an order or a conversion.' } } },
  render: () => (
    <div className="rounded-t-[28px] bg-surface px-5 pt-3 pb-6">
      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" />
      <div className="mb-4 text-[20px] font-semibold">Confirm order</div>
      <DetailRows className="!bg-elevated" rows={[{ k: 'Pair', v: 'BTC/USDT' }, { k: 'Side', v: 'Buy', tone: 'lime' }, { k: 'Type', v: 'Limit' }, { k: 'Total', v: '≈ 24.13 USDT' }]} />
      <Button block className="mt-4">Confirm buy</Button>
    </div>
  ),
}

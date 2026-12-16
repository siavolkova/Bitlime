import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { AmountField, Badge, PercentChips } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Inputs/Amount' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Amount: S = {
  name: 'Amount',
  parameters: { docs: { description: { story: 'Big number with a unit, a side action and a hint line. Stake amount and P2P “I want to pay”. Percent chips go under it.' } } },
  render: () => {
    const [p, setP] = useState('75%')
    return (
      <Stack>
        <Note used="Stake SOL"><AmountField label="Amount" value="10" unit="SOL" action={<Badge tone="lime">Max</Badge>} hint="Available 12.40 SOL · min 0.01 SOL" /></Note>
        <PercentChips value={p} onChange={setP} />
        <Note used="P2P · I want to pay"><AmountField label="I want to pay" value="100" action={<Badge>EUR ▾</Badge>} hint="≈ 107.40 USDT at the best price" /></Note>
        <Note used="Error"><AmountField label="Amount" value="0.001" unit="SOL" error="Minimum amount is 0.01 SOL" /></Note>
      </Stack>
    )
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Chips, Field, Segmented } from '../ui'

const meta = { title: 'Components/Inputs', component: Field } satisfies Meta<typeof Field>
export default meta
type S = StoryObj<typeof meta>

export const Default: S = { args: { label: 'Email', placeholder: 'name@example.com' } }
export const Filled: S = { args: { label: 'Email', defaultValue: 'alex@example.com' } }
export const Error: S = { args: { label: 'Email', defaultValue: 'alex@example', error: 'This doesn’t look like an email. Check for typos' } }
export const WithSuffix: S = { args: { label: 'Amount', defaultValue: '100', suffix: 'USDT', hint: 'Available: 500.00 USDT' } }
export const Disabled: S = { args: { label: 'Email', defaultValue: 'alex@example.com', disabled: true } }

export const SegmentedControl: S = {
  render: () => {
    const [v, setV] = useState<'buy' | 'sell'>('buy')
    return <Segmented value={v} onChange={setV} options={[{ v: 'buy', label: 'Buy' }, { v: 'sell', label: 'Sell' }]} />
  },
}
export const FilterChips: S = {
  render: () => {
    const [v, setV] = useState<'All' | 'Layer 1' | 'Solana' | 'Meme' | 'AI'>('All')
    return <Chips value={v} onChange={setV} options={['All', 'Layer 1', 'Solana', 'Meme', 'AI']} />
  },
}

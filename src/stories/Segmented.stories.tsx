import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Segmented } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Selection/Segmented' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const SegmentedStory: S = {
  name: 'Segmented',
  parameters: { docs: { description: { story: '**Light**: white active segment (Buy / Sell, Spot / Derivative). **Dark**: elevated active segment (Chart / Trade, My positions / Available).' } } },
  render: () => {
    const [a, setA] = useState('buy'), [b, setB] = useState('trade'), [c, setC] = useState('spot')
    return (
      <Stack>
        <Note used="Buy / Sell on the P2P screen"><Segmented value={a} onChange={setA} options={[{ v: 'buy', label: 'Buy' }, { v: 'sell', label: 'Sell' }]} /></Note>
        <Note used="Chart / Trade"><Segmented tone="dark" value={b} onChange={setB} options={[{ v: 'chart', label: 'Chart' }, { v: 'trade', label: 'Trade' }]} /></Note>
        <Note used="Spot / Derivative (small)"><div className="w-[150px]"><Segmented size="sm" tone="dark" value={c} onChange={setC} options={[{ v: 'spot', label: 'Spot' }, { v: 'der', label: 'Derivative' }]} /></div></Note>
      </Stack>
    )
  },
}

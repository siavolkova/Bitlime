import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Chips } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Selection/Filter chips' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const ChipsStory: S = {
  name: 'Filter chips',
  render: () => {
    const [a, setA] = useState('Popular'), [b, setB] = useState('All'), [c, setC] = useState('All methods')
    return (
      <Stack>
        <Note used="Favorites · Popular · New on Home and Markets"><Chips value={a} onChange={setA} options={['Favorites', 'Popular', 'New', 'Active coins']} /></Note>
        <Note used="Sector filter (soft)"><Chips tone="soft" size="sm" value={b} onChange={setB} options={['All', 'Solana', 'RWA', 'Meme', 'Payments', 'AI']} /></Note>
        <Note used="Payment methods (small)"><Chips size="sm" value={c} onChange={setC} options={['All methods', 'Revolut', 'Bank card', 'SEPA']} /></Note>
      </Stack>
    )
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { TextTabs } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Selection/Text tabs' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Tabs: S = {
  name: 'Text tabs',
  render: () => {
    const [a, setA] = useState('Account'), [b, setB] = useState('Price')
    return (
      <Stack>
        <Note used="Cryptocurrency / Account on Assets"><TextTabs value={a} onChange={setA} options={['Cryptocurrency', 'Account']} /></Note>
        <Note used="Pair page sections (small)"><TextTabs size="sm" value={b} onChange={setB} options={['Price', 'Information', 'Trade data', 'Audit', 'Analytics']} /></Note>
      </Stack>
    )
  },
}

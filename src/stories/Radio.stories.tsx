import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { RadioRow } from '../ui/ds'
import { Stack } from './_helpers'

const meta = { title: 'Selection/Radio' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Radio: S = {
  name: 'Radio row',
  parameters: { docs: { description: { story: 'One of many: document type in verification.' } } },
  render: () => {
    const [v, setV] = useState('Passport')
    return <Stack gap="gap-2.5" >{['Passport', 'ID card', 'Driver’s license', 'Residence permit'].map((t) => <RadioRow key={t} label={t} selected={v === t} onSelect={() => setV(t)} />)}</Stack>
  },
}

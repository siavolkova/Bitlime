import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Checkbox } from '../ui/ds'
import { Stack } from './_helpers'

const meta = { title: 'Selection/Checkbox' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const CheckboxStory: S = {
  name: 'Checkbox',
  parameters: { docs: { description: { story: 'Square checkbox: TP/SL, Iceberg, Show current, terms of use.' } } },
  render: () => {
    const [a, setA] = useState(true), [b, setB] = useState(false)
    return <Stack gap="gap-3"><Checkbox checked={a} onChange={setA} label="TP/SL" /><Checkbox checked={b} onChange={setB} label="Iceberg" /><Checkbox checked={false} label="I agree to Bitlime’s Terms of Use and Privacy Policy" /></Stack>
  },
}

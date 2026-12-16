import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Toggle } from '../ui/ds'
import { Row, Stack } from './_helpers'

const meta = { title: 'Selection/Toggle' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Switch: S = {
  name: 'Toggle',
  render: () => {
    const [a, setA] = useState(true), [b, setB] = useState(false)
    return <Stack gap="gap-3"><Row><Toggle on={a} onChange={setA} label="Auto-compound" /><span className="text-[13px]">Auto-compound · on</span></Row><Row><Toggle on={b} onChange={setB} label="Hide account" /><span className="text-[13px]">Hide account · off</span></Row></Stack>
  },
}

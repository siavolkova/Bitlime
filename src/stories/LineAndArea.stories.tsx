import type { Meta, StoryObj } from '@storybook/react-vite'
import { AreaChart, Sparkline } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Charts/Line and area' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Lines: S = {
  name: 'Line and area',
  render: () => (
    <Stack>
      <Note used="Balance over time on Assets"><div className="rounded-[20px] bg-surface p-3"><AreaChart seed="bal" /></div></Note>
      <Note used="Sparkline up and down"><div className="flex gap-3"><Sparkline seed="a" up /><Sparkline seed="b" up={false} /></div></Note>
    </Stack>
  ),
}

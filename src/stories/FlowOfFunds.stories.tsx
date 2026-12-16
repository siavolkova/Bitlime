import type { Meta, StoryObj } from '@storybook/react-vite'
import { FlowRings, NetFlowBars } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Charts/Flow of funds' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Flow: S = {
  name: 'Flow of funds',
  render: () => (
    <Stack>
      <Note used="One ring per order size: large outside, small inside"><div className="flex justify-center rounded-[20px] bg-surface p-4"><FlowRings rings={[{ buy: 46 }, { buy: 52 }, { buy: 51 }]} net="-108,740" /></div></Note>
      <Note used="Net flow of large orders, 5 days"><div className="rounded-[20px] bg-surface p-3"><NetFlowBars values={[-10502, -4481, -1593, -5339, -2730]} /></div></Note>
    </Stack>
  ),
}

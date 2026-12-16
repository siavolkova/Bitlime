import type { Meta, StoryObj } from '@storybook/react-vite'
import { BookRatio, Gauge, SplitBar } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Charts/Market sentiment' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Sentiment: S = {
  name: 'Market sentiment',
  render: () => (
    <Stack>
      <Note used="Fear & Greed index"><div className="flex items-center justify-between rounded-[20px] bg-surface p-4"><div className="max-w-[180px]"><div className="text-[14px] font-medium">Fear & Greed index</div><div className="mt-1 text-[11px] text-muted">0 — extreme fear, 100 — extreme greed. Today buyers are more active than sellers.</div></div><Gauge value={62} /></div></Note>
      <Note used="Distribution of price changes"><SplitBar left={324} right={112} /></Note>
      <Note used="Order book buy / sell pressure"><BookRatio buy={55} /></Note>
    </Stack>
  ),
}

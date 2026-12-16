import type { Meta, StoryObj } from '@storybook/react-vite'
import { Candles } from '../ui/ds'

const meta = {
  title: 'Charts/Candles',
  component: Candles,
  args: { seed: 'CAT1d', volume: true },
  parameters: { docs: { description: { component: 'Charts from the screens. Green is up (#A0DE28), orange is down (#F86832), lime marks the moving average and the balance line. Every chart takes a seed so it draws the same every time.' } } },
  render: (a) => <div className="rounded-[20px] bg-surface p-3"><Candles {...a} /></div>,
} satisfies Meta<typeof Candles>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = {}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Donut, DONUT } from '../ui/ds'

const meta = { title: 'Charts/Distribution' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Distribution: S = {
  render: () => (
    <div className="flex items-center gap-5 rounded-[20px] bg-surface p-4">
      <Donut parts={[75.93, 24.07, 0.5, 0.5, 0.5]} />
      <div className="flex-1 space-y-1 text-[11px]">{['Spot account', 'Earn', 'Margin', 'Funding', 'Other'].map((l, i) => <div key={l} className="flex justify-between"><span className="flex items-center gap-1.5 text-muted"><span className="h-1.5 w-1.5 rounded-full" style={{ background: DONUT[i] }} />{l}</span><span>{['75.93%', '24.07%', '‹0.01%', '‹0.01%', '‹0.01%'][i]}</span></div>)}</div>
    </div>
  ),
}

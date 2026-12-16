import type { Meta, StoryObj } from '@storybook/react-vite'

const COLORS = [
  ['Background', '#0C1020'], ['Surface', '#19203B'], ['Elevated', '#212C4D'], ['Brand lime', '#D5F24D'],
  ['Price up', '#A0DE28'], ['Price down', '#F86832'], ['Ink', '#EEF2FF'], ['Muted', '#A9B3D1'],
]
function Tokens() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3">
        {COLORS.map(([n, h]) => (
          <div key={n} className="overflow-hidden rounded-2xl bg-surface"><div className="h-16" style={{ background: h }} /><div className="p-3 text-[13px]"><div className="font-semibold">{n}</div><div className="text-muted">{h}</div></div></div>
        ))}
      </div>
      <div className="space-y-1">
        <div className="text-[40px] leading-none font-bold">13,453 $</div>
        <div className="text-[26px] font-semibold">Welcome to Bitlime</div>
        <div className="text-[16px] font-semibold">Your first steps</div>
        <div className="text-[14px] text-muted">Manrope · one font for everything</div>
      </div>
    </div>
  )
}
const meta = { title: 'Foundations/Tokens', component: Tokens } satisfies Meta<typeof Tokens>
export default meta
export const ColorsAndType: StoryObj<typeof meta> = {}

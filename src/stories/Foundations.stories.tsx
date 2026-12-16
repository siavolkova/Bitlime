import type { Meta, StoryObj } from '@storybook/react-vite'

const COLORS = [
  ['bg', 'Background', '#0C1020', 'Page'], ['surface', 'Surface', '#19203B', 'Cards, fields, secondary buttons'], ['elevated', 'Elevated', '#212C4D', 'Tab bar, chips inside cards, disabled'],
  ['line', 'Line', '#2A3558', 'Dividers, empty steps'], ['lime', 'Brand lime', '#D5F24D', 'Primary action, selection, focus'], ['up', 'Price up', '#A0DE28', 'Growth, Buy side, Active'],
  ['down', 'Price down', '#F86832', 'Fall, Sell, errors'], ['risk', 'Risk', '#F2555A', 'High risk'], ['ink', 'Ink', '#EEF2FF', 'Text, active chip, tip'], ['muted', 'Muted', '#A9B3D1', 'Secondary text'], ['faint', 'Faint', '#6F7A9C', 'Placeholders, disabled text'],
]
const TINTS = [['lime/15', 'Lime badge', 'bg-lime/15'], ['up/15', 'Up pill', 'bg-up/15'], ['down/15', 'Down pill, Log out', 'bg-down/15'], ['risk/15', 'High risk', 'bg-risk/15']]
const TYPE = [
  ['Balance', 'text-[50px] font-medium tracking-[-0.03em]', '13,453 $'], ['Screen title', 'text-[32px] font-medium', 'Staking'], ['Section', 'text-[24px] font-medium', 'Markets'],
  ['Card title', 'text-[17px] font-medium', 'Your first steps'], ['Button', 'text-[16px] font-semibold', 'Registration'], ['Body', 'text-[14px]', 'Verify your identity'], ['Caption', 'text-[12px] text-muted', 'Vol 1.24B USDT'], ['Micro', 'text-[10px] text-muted', 'Available after verification'],
]
const RADII = [['Pill', 'rounded-full', 'Buttons, fields, chips, rows'], ['28', 'rounded-[28px]', 'Balance card, sheets'], ['24', 'rounded-[24px]', 'List cards'], ['20', 'rounded-[20px]', 'Coin, news, lesson cards'], ['12', 'rounded-[12px]', 'Trade fields, code cells'], ['8', 'rounded-lg', 'Change pill']]

function Colors() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-3">
        {COLORS.map(([t, n, h, u]) => (
          <div key={t} className="overflow-hidden rounded-2xl border border-white/5 bg-surface"><div className="h-14" style={{ background: h }} /><div className="p-3 text-[12px]"><div className="font-semibold">{n}</div><div className="text-muted">{h} · {t}</div><div className="mt-1 text-faint">{u}</div></div></div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-3">{TINTS.map(([t, u, c]) => <div key={t} className="rounded-2xl bg-surface p-3 text-[12px]"><div className={`h-8 rounded-lg ${c}`} /><div className="mt-2 font-semibold">{t}</div><div className="text-faint">{u}</div></div>)}</div>
    </div>
  )
}
function Type() {
  return <div className="space-y-3">{TYPE.map(([n, c, t]) => <div key={n} className="flex items-baseline gap-4"><span className="w-28 shrink-0 text-[11px] text-faint">{n}<br />{c.match(/\d+px/)?.[0]}</span><span className={c}>{t}</span></div>)}<p className="pt-2 text-[12px] text-muted">Manrope for everything. Numbers use tabular figures so prices line up.</p></div>
}
function Radii() {
  return <div className="grid grid-cols-3 gap-3">{RADII.map(([n, c, u]) => <div key={n} className="text-[12px]"><div className={`h-16 border border-lime/50 bg-surface ${c}`} /><div className="mt-2 font-semibold">{n}</div><div className="text-faint">{u}</div></div>)}</div>
}

const meta = { title: 'Foundations/Tokens', component: Colors, parameters: { wide: true, docs: { description: { component: 'Colours, type and radii measured from the Bitlime screens. Dark navy base, one lime signal.' } } } } satisfies Meta<typeof Colors>
export default meta
type S = StoryObj<typeof meta>
export const Palette: S = {}
export const Typography: S = { render: () => <Type /> }
export const Radius: S = { render: () => <Radii /> }

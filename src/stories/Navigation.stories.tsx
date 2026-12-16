import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { TabBar, type TabId } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = {
  title: 'Navigation/Tab bar',
  component: TabBar,
  args: { active: 'home', floating: false },
  argTypes: { active: { control: 'inline-radio', options: ['home', 'markets', 'trade', 'earn', 'assets'] }, onChange: { action: 'change' } },
  parameters: { docs: { description: { component: 'Floating capsule with five sections. The active section opens into a white capsule with icon and label; the inner marks of its icon invert. Others show the icon only. **Pressed** (icon brightens) is not in the mockups.' } } },
} satisfies Meta<typeof TabBar>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = {}

export const EveryActiveTab: S = {
  name: 'Each section active',
  render: () => (
    <Stack gap="gap-4">
      {(['home', 'markets', 'trade', 'earn', 'assets'] as const).map((t) => <Note key={t} used={{ home: 'Main', markets: 'Markets', trade: 'Trade', earn: 'Earn', assets: 'Assets' }[t]}><TabBar active={t} floating={false} /></Note>)}
    </Stack>
  ),
}

export const Interactive: S = { render: () => { const [t, setT] = useState<TabId>('trade'); return <TabBar active={t} onChange={setT} floating={false} /> } }

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge, StatusDot } from '../ui/ds'
import { Note, Row, Stack } from './_helpers'

const meta = {
  title: 'Badges/Badge',
  component: Badge,
  args: { children: 'Start', tone: 'lime', size: 'md', shape: 'pill', solid: false },
  argTypes: { tone: { control: 'select', options: ['neutral', 'lime', 'up', 'down', 'risk', 'warn'] }, size: { control: 'inline-radio', options: ['sm', 'md'] }, shape: { control: 'inline-radio', options: ['pill', 'tag'] }, icon: { control: false } },
  parameters: { docs: { description: { component: 'Short status or label. Tone carries the meaning: **neutral** is done or informational, **lime** is the next thing to do or a recommendation, **up / down** follow the price colours, **risk** warns, **warn** is waiting.' } } },
} satisfies Meta<typeof Badge>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = {}

export const Tones: S = {
  render: () => (
    <Stack>
      <Note used="Neutral · Done on a lesson, Standard VIP level, payment methods"><Row><Badge>Done</Badge><Badge>Standard</Badge><Badge>Revolut</Badge></Row></Note>
      <Note used="Lime · Start, 1 of 4, Recommended, Verified, Low fee, In progress"><Row><Badge tone="lime">Start</Badge><Badge tone="lime">1 of 4</Badge><Badge tone="lime" size="sm">Recommended</Badge><Badge tone="lime" size="sm" icon="check">Verified</Badge></Row></Note>
      <Note used="Up / warn · staking status Active, Activating"><Row><Badge tone="up" size="sm">Active</Badge><Badge tone="warn" size="sm">Activating</Badge></Row></Note>
      <Note used="Risk · High risk next to a ticker (tag shape)"><Row><Badge tone="risk" size="sm" shape="tag">High risk</Badge></Row></Note>
      <Note used="Solid · DEMO next to the pair in demo mode"><Row><Badge solid size="sm" shape="tag">DEMO</Badge></Row></Note>
    </Stack>
  ),
}

export const LessonStatus: S = {
  name: 'Start → Done',
  parameters: { docs: { description: { story: 'The same slot on a lesson card switches from Start to Done.' } } },
  render: () => <Row><span className="text-[12px] text-muted">4 min</span><Badge tone="lime">Start</Badge><span className="mx-3 text-faint"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" style={{display:"block"}}><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span className="text-[12px] text-muted">2 min</span><Badge>Done</Badge></Row>,
}

export const Status: S = {
  name: 'Status dot',
  render: () => <Stack gap="gap-3"><StatusDot tone="up">Staked</StatusDot><StatusDot tone="warn">Activating</StatusDot><StatusDot tone="off">Earning rewards</StatusDot></Stack>,
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tip } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = {
  title: 'Overlays/First-time tip',
  component: Tip,
  args: { step: 'Tip 1 of 3', title: 'Limit price', children: 'The price you’re willing to pay. Your order fills only when the market reaches it. Tap BBO to use the best current price.', next: 'Next', pointer: 'top' },
  argTypes: { pointer: { control: 'inline-radio', options: [undefined, 'top', 'bottom'] }, onSkip: { action: 'skip' }, onNext: { action: 'next' } },
  parameters: { docs: { description: { component: 'Shown once, at a risky or new moment. Light card with a pointer to the element it explains; the element itself gets a white outline (see Button → highlighted).' } } },
} satisfies Meta<typeof Tip>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = {}

export const Kinds: S = {
  render: () => (
    <Stack>
      <Note used="Series of tips in demo mode: Skip tips + Next"><Tip step="Tip 1 of 3" title="Limit price" onSkip={() => {}} onNext={() => {}} pointer="top">The price you’re willing to pay. Your order fills only when the market reaches it.</Tip></Note>
      <Note used="Single warning: Got it"><Tip step="First stake" title="Your SOL will be locked" next="Got it" onNext={() => {}} pointer="top">While staked and for ~2 days after you unstake, you can’t sell or send it.</Tip></Note>
    </Stack>
  ),
}

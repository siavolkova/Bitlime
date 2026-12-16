import type { Meta, StoryObj } from '@storybook/react-vite'
import { History, Plus, Share2 } from 'lucide-react'
import { Button, SocialMark } from '../ui/ds'
import { Note, Row, Stack } from './_helpers'

const meta = {
  title: 'Buttons/Button',
  component: Button,
  args: { children: 'Registration', variant: 'primary', size: 'lg', block: true, disabled: false, highlighted: false, chevron: false },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'tonal', 'dim', 'sell', 'destructive', 'inverse', 'link', 'quiet'] },
    size: { control: 'inline-radio', options: ['lg', 'md', 'sm', 'xs'] },
    forceState: { control: 'inline-radio', options: [undefined, 'pressed'] },
    icon: { control: false },
  },
  parameters: { docs: { description: { component: 'One button, nine variants. **Primary** is the one main action on a screen. **Secondary** is the alternative next to it or under it. **Tonal** sits inside a card, **dim** on the balance card. **Sell** is the pair to the lime Buy. **Destructive** is Log out. **Inverse** lives on the light tip. **Link** and **quiet** are text-only.' } } },
} satisfies Meta<typeof Button>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = {}

export const Variants: S = {
  parameters: { docs: { description: { story: 'Every variant as drawn, with the screen it comes from.' } } },
  render: () => (
    <Stack>
      <Note used="Registration, Confirm, Continue, Trade, Next lesson, Confirm transfer, Return to services"><Button block>Registration</Button></Note>
      <Note used="Back to Main, Skip, More pairs, All markets, Add other trading pairs"><Button block variant="secondary">Back to Main</Button></Note>
      <Note used="Earn and Trade in a coin card, Good / Bad after a P2P order"><Row><Button size="sm" variant="tonal" className="flex-1">Earn</Button><Button size="sm" variant="tonal" className="flex-1">Trade</Button></Row></Note>
      <Note used="Send and Transfer on the balance card"><div className="rounded-[24px] bg-[linear-gradient(160deg,#2A3563,#1E2545)] p-4"><Row><Button size="md" className="flex-1">Deposit</Button><Button size="md" variant="dim" className="flex-1">Send</Button><Button size="md" variant="dim" className="flex-1">Transfer</Button></Row></div></Note>
      <Note used="Buy and Sell on the trade form"><Row><Button size="md" className="flex-1">Buy</Button><Button size="md" variant="sell" className="flex-1">Sell</Button></Row></Note>
      <Note used="Log out next to Change account"><Row><Button size="md" variant="destructive" className="flex-1">Log out</Button><Button size="md" variant="secondary" className="flex-1">Change account</Button></Row></Note>
      <Note used="Next and Got it on a first-time tip"><div className="flex justify-end rounded-2xl bg-ink p-3"><Button size="sm" variant="inverse">Got it</Button></div></Note>
      <Note used="Update quote, Use email code instead, Log in · Cancel order, Skip tips"><Row><Button variant="link" size="sm">Update quote</Button><Button variant="quiet" size="sm">Cancel order</Button></Row></Note>
    </Stack>
  ),
}

export const Sizes: S = {
  render: () => (
    <Stack>
      <Note used="lg 52 · full-width actions at the bottom of a screen"><Button block>Continue</Button></Note>
      <Note used="md 44 · half-width pairs: Stake more / Unstake, Buy · demo"><Row><Button size="md" className="flex-1">Stake more</Button><Button size="md" variant="secondary" className="flex-1">Unstake</Button></Row></Note>
      <Note used="sm 32 · inside cards: Start, Continue, Buy from a seller"><Row><Button size="sm">Start</Button><Button size="sm">Continue</Button><Button size="sm">Buy</Button></Row></Note>
      <Note used="xs 28 · small actions: Cancel on an open order"><Row><Button size="xs" variant="tonal">Cancel</Button></Row></Note>
    </Stack>
  ),
}

export const States: S = {
  parameters: { docs: { description: { story: 'Default, disabled and highlighted are drawn in the mockups. **Pressed is not in the mockups**: added for the live prototype so a tap gets feedback.' } } },
  render: () => (
    <Stack>
      {(['primary', 'secondary'] as const).map((v) => (
        <div key={v} className="grid grid-cols-2 gap-3">
          <Note used="Default"><Button block variant={v} size="md">Confirm</Button></Note>
          <Note used="Pressed · not in mockups"><Button block variant={v} size="md" forceState="pressed">Confirm</Button></Note>
          <Note used="Disabled · Preliminary result"><Button block variant={v} size="md" disabled>Preliminary result</Button></Note>
          <Note used="Highlighted · I've paid under a tip"><Button block variant={v} size="md" highlighted>I’ve paid</Button></Note>
        </div>
      ))}
    </Stack>
  ),
}

export const WithIcon: S = {
  render: () => (
    <Stack>
      <Note used="Share on the deposit address screen"><Button block icon={<Share2 size={16} />}>Share</Button></Note>
      <Note used="Conversion history on the success screen"><Button block variant="secondary" icon={<History size={16} />}>Conversion history</Button></Note>
      <Note used="Add other trading pairs"><Button block variant="secondary" icon={<span className="grid h-4 w-4 place-items-center rounded-full bg-ink text-bg"><Plus size={11} strokeWidth={3} /></span>}>Add other trading pairs</Button></Note>
      <Note used="More pairs, All markets: chevron after the label"><Button block variant="secondary" chevron>All markets</Button></Note>
    </Stack>
  ),
}

export const SocialSignIn: S = {
  parameters: { docs: { description: { story: 'Secondary button with a brand mark on the left. Sign-up screen.' } } },
  render: () => (
    <Stack>
      <Button block variant="secondary" icon={<SocialMark.google />} className="font-normal">Sign in with Google</Button>
      <Button block variant="secondary" icon={<SocialMark.apple />} className="font-normal">Sign in with Apple</Button>
      <Button block variant="secondary" icon={<SocialMark.telegram />} className="font-normal">Sign in with Telegram</Button>
    </Stack>
  ),
}

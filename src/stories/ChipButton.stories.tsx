import type { Meta, StoryObj } from '@storybook/react-vite'

import { ChipButton } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Buttons/Chip button' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Chip: S = {
  name: 'Chip button',
  parameters: { docs: { description: { story: 'Small action shaped like a chip. Cancel all turns orange when there are open orders.' } } },
  render: () => (
    <Stack>
      <Note used="No open orders"><ChipButton>Cancel all</ChipButton></Note>
      <Note used="Open orders (1)"><ChipButton active>Cancel all</ChipButton></Note>
      <Note used="Exit on the demo banner"><ChipButton tone="elevated">Exit</ChipButton></Note>
    </Stack>
  ),
}

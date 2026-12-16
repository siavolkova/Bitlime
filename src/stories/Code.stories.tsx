import type { Meta, StoryObj } from '@storybook/react-vite'

import { OtpInput } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Inputs/Code' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Code: S = {
  name: 'Code (6 digits)',
  render: () => (
    <Stack>
      <Note used="Typing: the next cell has a lime ring"><OtpInput value="481" /></Note>
      <Note used="Complete"><OtpInput value="481920" /></Note>
      <Note used="Wrong code"><OtpInput value="481920" error /></Note>
    </Stack>
  ),
}

import type { Meta, StoryObj } from '@storybook/react-vite'

import { AddressField } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Inputs/Address' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Address: S = {
  render: () => (
    <Stack>
      <Note used="Send USDT"><AddressField value="TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE" /></Note>
      <Note used="Highlighted under the first-withdrawal tip"><AddressField value="TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE" highlighted /></Note>
    </Stack>
  ),
}

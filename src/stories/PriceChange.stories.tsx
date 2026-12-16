import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChangePill, GainChip } from '../ui/ds'
import { Note, Row, Stack } from './_helpers'

const meta = { title: 'Badges/Price change' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const PriceChange: S = {
  name: 'Price change',
  parameters: { docs: { description: { story: 'Solid pill (78×32) in market rows; plain coloured text under a price; arrow chip under the balance.' } } },
  render: () => (
    <Stack>
      <Note used="Market rows"><Row><ChangePill v={0.38} /><ChangePill v={-1.27} /><ChangePill v={58.83} /></Row></Note>
      <Note used="Under a price: starter pairs, coin cards"><Row><ChangePill v={0.66} solid={false} /><ChangePill v={-0.16} solid={false} /></Row></Note>
      <Note used="Under the balance"><Row><GainChip v={3.2} /><GainChip v={-1.4} /></Row></Note>
    </Stack>
  ),
}

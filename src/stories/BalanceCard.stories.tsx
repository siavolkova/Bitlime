import type { Meta, StoryObj } from '@storybook/react-vite'

import { BalanceCard } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Cards/Balance card' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Balance: S = {
  name: 'Balance card',
  parameters: { docs: { description: { story: 'Six variants: guest (blurred, reward, Registration), home, assets, with a chart, with the asset split, and hidden.' } } },
  render: () => (
    <Stack>
      <Note used="Guest · before sign-up"><BalanceCard variant="guest" amount="1,000.00" /></Note>
      <Note used="Home"><BalanceCard variant="home" /></Note>
      <Note used="Assets · Review"><BalanceCard variant="assets" amount="13,453.00" /></Note>
      <Note used="Assets · chart"><BalanceCard variant="chart" amount="13,453.00" /></Note>
      <Note used="Assets · distribution"><BalanceCard variant="distribution" amount="13,453.00" /></Note>
      <Note used="Assets · hidden balance"><BalanceCard variant="hidden" /></Note>
    </Stack>
  ),
}

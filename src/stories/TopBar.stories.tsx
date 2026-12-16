import type { Meta, StoryObj } from '@storybook/react-vite'

import { History } from 'lucide-react'
import { HomeHeader, IconButton, TopBar } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Navigation/Top bar' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const TopBars: S = {
  name: 'Top bar',
  render: () => (
    <Stack>
      <Note used="Inner screen: back, title, history"><TopBar title="Stake SOL" onBack={() => {}} right={<IconButton label="History"><History size={18} /></IconButton>} /></Note>
      <Note used="Home header: profile, logo, search, scan"><HomeHeader /></Note>
    </Stack>
  ),
}

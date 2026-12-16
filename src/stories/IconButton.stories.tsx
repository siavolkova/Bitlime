import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChevronLeft, History, CircleHelp, X } from 'lucide-react'
import { IconButton } from '../ui/ds'
import { Row } from './_helpers'

const meta = { title: 'Buttons/Icon button' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Icon: S = {
  name: 'Icon button',
  parameters: { docs: { description: { story: 'Round 40 (top bar) and 32 (inside sheets) buttons.' } } },
  render: () => (
    <Row>
      <IconButton label="Back"><ChevronLeft size={20} /></IconButton>
      <IconButton label="History"><History size={18} /></IconButton>
      <IconButton label="Help"><CircleHelp size={18} /></IconButton>
      <IconButton label="Close" size="sm" tone="elevated"><X size={16} /></IconButton>
    </Row>
  ),
}

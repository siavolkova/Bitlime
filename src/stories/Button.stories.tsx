import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus } from 'lucide-react'
import { Button } from '../ui'

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Registration', variant: 'primary', size: 'lg', block: true },
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] }, size: { control: 'inline-radio', options: ['lg', 'md', 'sm'] } },
} satisfies Meta<typeof Button>
export default meta
type S = StoryObj<typeof meta>

export const Primary: S = {}
export const Secondary: S = { args: { variant: 'secondary', children: 'Back to Main' } }
export const Ghost: S = { args: { variant: 'ghost', children: 'Skip tips' } }
export const WithIcon: S = { args: { size: 'md', children: <><Plus size={16} />Deposit</> } }
export const Disabled: S = { args: { disabled: true, children: 'Continue' } }

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Gift, GraduationCap, LayoutGrid, TrendingUp, Wallet } from 'lucide-react'
import { ChecklistItem, LessonCard, QuickAction, StepProgress, Badge } from '../ui/ds'

const meta = { title: 'Cards/Learning' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Lessons: S = {
  name: 'Lesson card',
  parameters: { docs: { description: { story: 'Status switches the badge and the icon colour: lime for Start, grey for Done.' } } },
  render: () => <div className="flex gap-3 overflow-x-auto"><LessonCard title="What is cryptocurrency?" minutes={2} status="done" /><LessonCard title="Why networks matter" minutes={4} status="start" /></div>,
}

export const Checklist: S = {
  name: 'First steps checklist',
  render: () => (
    <div className="rounded-[24px] bg-surface p-5">
      <div className="flex items-center justify-between"><span className="text-[17px] font-medium">Your first steps</span><Badge tone="lime">1 of 4</Badge></div>
      <div className="mt-3"><StepProgress total={4} done={1} /></div>
      <div className="mt-2">
        <ChecklistItem state="done" title="Create an account" sub="Done" />
        <ChecklistItem state="current" title="Verify your identity" sub="3 min · unlocks deposits" />
        <ChecklistItem state="next" title="Try a demo trade" sub="1,000 practice USDT, no risk" />
        <ChecklistItem state="locked" title="Make your first deposit" sub="Available after verification" />
      </div>
    </div>
  ),
}

export const QuickActions: S = {
  name: 'Quick actions',
  render: () => <div className="flex justify-between"><QuickAction icon={<GraduationCap size={20} />} label="Education" /><QuickAction icon={<Gift size={20} />} label="Bonus" /><QuickAction icon={<Wallet size={20} />} label="Wallet" /><QuickAction icon={<TrendingUp size={20} />} label="Earn" /><QuickAction icon={<LayoutGrid size={20} />} label="More" /></div>,
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Slider, StepProgress } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Selection/Progress and slider' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Progress: S = {
  render: () => <Stack><Note used="Your first steps · 1 of 4"><StepProgress total={4} done={1} /></Note><Note used="Lesson 3 of 6"><StepProgress total={6} done={3} /></Note></Stack>,
}

export const SliderStory: S = { name: 'Slider', render: () => { const [v, setV] = useState(25); return <Note used="Amount slider on the trade form"><Slider value={v} onChange={setV} /></Note> } }

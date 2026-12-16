import type { Meta, StoryObj } from '@storybook/react-vite'

import { CheckCircle } from '../ui/ds'
import { Note, Row } from './_helpers'

const meta = {
  title: 'Selection/Check circle',
  component: CheckCircle,
  args: { state: 'checked', size: 26 },
  argTypes: { state: { control: 'inline-radio', options: ['checked', 'unchecked', 'current', 'locked'] } },
  parameters: { docs: { description: { component: 'Round check for **multi-select**: starter pairs and first steps. It is a checkbox, not a radio: several can be on at once. Single choice uses the Radio row.' } } },
} satisfies Meta<typeof CheckCircle>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = {}

export const AllStates: S = {
  name: 'States',
  render: () => (
    <Row>
      {(['checked', 'unchecked', 'current', 'locked'] as const).map((s) => <Note key={s} used={s}><CheckCircle state={s} /></Note>)}
    </Row>
  ),
}

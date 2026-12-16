import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { TextField } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = {
  title: 'Inputs/Text field',
  component: TextField,
  args: { label: 'Email / Phone Number', placeholder: 'name@mail.com', value: 'leo.hart@mail', error: '', clearable: true, password: false },
  parameters: { docs: { description: { component: 'Fields as drawn. States in the mockups: **empty, filled, focused** (lime ring) and **error** (orange ring + message under the field). Disabled fields are not drawn.' } } },
} satisfies Meta<typeof TextField>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = { render: (a) => { const [v, setV] = useState(String(a.value ?? '')); return <TextField {...a} value={v} onChange={(e) => setV(e.target.value)} /> } }

export const States: S = {
  render: () => (
    <Stack>
      <Note used="Empty"><TextField label="Email / Phone Number" placeholder="name@mail.com" /></Note>
      <Note used="Focused"><TextField label="Email / Phone Number" defaultValue="leo.hart@" state="focus" /></Note>
      <Note used="Filled"><TextField label="Email / Phone Number" defaultValue="leo.hart@mail.com" /></Note>
      <Note used="Error · sign-up screen"><TextField label="Email / Phone Number" value="leo.hart@mail" clearable readOnly error="Check your email or phone number — something’s not right" /></Note>
      <Note used="Password with show / hide and a hint"><TextField label="Password" type="password" defaultValue="secret123" password hint="At least 8 characters, one number and one letter" /></Note>
    </Stack>
  ),
}

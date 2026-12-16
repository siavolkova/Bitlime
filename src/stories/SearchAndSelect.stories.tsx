import type { Meta, StoryObj } from '@storybook/react-vite'

import { SearchField, Select } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Inputs/Search and select' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Search: S = { render: () => <Note used="Search pairs, Search coin"><SearchField placeholder="Search pairs" /></Note> }

export const SelectField: S = {
  name: 'Select',
  render: () => (
    <Stack>
      <Note used="Country / region of residence"><Select label="Country/region of residence" value="Germany" /></Note>
      <Note used="Open"><Select label="Country/region of residence" value="Germany" open /></Note>
      <Note used="Order type on the trade form (small)"><Select size="sm" value="Limit" /></Note>
    </Stack>
  ),
}

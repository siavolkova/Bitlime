import type { Meta, StoryObj } from '@storybook/react-vite'

import { DetailRows, ListRow, Badge } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Cards/Details and lists' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Details: S = {
  name: 'Details and lists',
  render: () => (
    <Stack>
      <Note used="Confirmation, deposit credited, staking estimate"><DetailRows rows={[{ k: 'Network', v: 'Tron (TRC20)' }, { k: 'Confirmations', v: '1 / 1', tone: 'lime' }, { k: 'Time', v: 'Nov 4, 11:03' }, { k: 'TxID', v: '8f3a…c21e' }]} /></Note>
      <Note used="Settings, account information, accounts">
        <div className="divide-y divide-white/[.07] rounded-[24px] bg-surface px-4">
          <ListRow label="Verification" value={<Badge tone="lime" size="sm" icon="check">Verified</Badge>} />
          <ListRow label="Language" value="English" />
          <ListRow label="Spot" value="10,214.37 $" />
          <ListRow label="Disable account" sub="Temporarily block logins and trading" danger />
        </div>
      </Note>
    </Stack>
  ),
}

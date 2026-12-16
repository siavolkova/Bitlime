import type { Meta, StoryObj } from '@storybook/react-vite'

import { NetworkCard, OrderCard, SellerCard } from '../ui/ds'
import { Note, Stack, coin } from './_helpers'

const meta = { title: 'Cards/P2P and orders' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Trading: S = {
  name: 'P2P, orders, networks',
  render: () => (
    <Stack gap="gap-3">
      <Note used="P2P seller"><SellerCard name="CryptoLukas" rate="0.931 EUR" limit="20 – 5,000 EUR" stats="99.2% · 1,240 orders" methods={['Revolut', 'Bank card']} /></Note>
      <Note used="Open order"><OrderCard icon={coin('BTC', 28)} pair="BTC/USDT" type="Limit · Buy" time="2026-11-04 14:09:31" filled={0} rows={[['Amount', '0.000239 BTC'], ['Price', '100,952.49 USDT']]} /></Note>
      <Note used="Network in Select a network"><div className="rounded-[24px] bg-surface p-3"><NetworkCard name="Tron (TRC20)" conf={1} min="0.01 USDT" arrival="1 min" recommended /></div></Note>
    </Stack>
  ),
}

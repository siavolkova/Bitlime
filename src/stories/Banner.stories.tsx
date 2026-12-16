import type { Meta, StoryObj } from '@storybook/react-vite'

import { Lock, Play, Crown } from 'lucide-react'
import { Banner, Button, ChipButton } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Cards/Banner' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const Banners: S = {
  render: () => (
    <Stack gap="gap-3">
      <Note used="Demo mode on Trade"><Banner icon={<Play size={12} fill="currentColor" />} title="Demo mode" text="Practice balance: 1,000 USDT · no real money" action={<ChipButton tone="elevated">Exit</ChipButton>} /></Note>
      <Note used="New to crypto? on Buy / P2P"><Banner tone="lime" title="New to crypto? Start with P2P" text="Buy USDT with a bank card from verified sellers. Bitlime holds the crypto until your payment is confirmed." link="How P2P works · 2 min" /></Note>
      <Note used="VIP status on Profile"><Banner icon={<Crown size={14} />} title="Deposit 25,000 USDT and get VIP status!" action={<Button size="sm">Deposit</Button>} /></Note>
      <Note used="Highlighted under a tip"><Banner tone="outline" icon={<Lock size={13} />} title="Unstaking takes ~2 days. Staked SOL can’t be traded." /></Note>
    </Stack>
  ),
}

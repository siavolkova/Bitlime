import type { Meta, StoryObj } from '@storybook/react-vite'

import { NewsCard, NewsTicker, SectionHeader } from '../ui/ds'
import { Note, Stack } from './_helpers'

const meta = { title: 'Cards/News' } satisfies Meta
export default meta
type S = StoryObj<typeof meta>

export const News: S = {
  render: () => (
    <Stack gap="gap-3">
      <SectionHeader title="News" aside="July 18, 2026" />
      <NewsCard img="./news/n1.webp" title="Bitcoin (BTC) dips below 101,000 USDT, still up 0.66% in 24h" />
      <NewsCard img="./news/n2.webp" title="Daily boosts on Bitlime" />
      <NewsCard img="./news/n3.webp" title="The Altcoin Season Index rose to 45 (BTC +0.13%)" />
      <Note used="One-line news strip on the guest Home"><NewsTicker text="Bitcoin (BTC) dips below 101,000 USDT, still up 0.66% in 24h" date="Jul 18" /></Note>
    </Stack>
  ),
}

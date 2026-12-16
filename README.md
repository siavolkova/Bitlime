# Bitlime

**Easy to start. Nothing left out.** An interactive prototype of a crypto app for first-time investors: from the first screen to the first trade.

**Live prototype:** [siavolkova.github.io/Bitlime](https://siavolkova.github.io/Bitlime/) · **Storybook:** [siavolkova.github.io/Bitlime/storybook](https://siavolkova.github.io/Bitlime/storybook/) · **Case study:** [Bitlime in the portfolio](https://designportfoliov2-pink.vercel.app/bitlime.html)

<p>
  <img src="media/guest.png" width="200" alt="Account preview with a locked balance before sign-up">
  <img src="media/first-steps.png" width="200" alt="Home with the first steps checklist">
  <img src="media/network.png" width="200" alt="Network selection with fee, minimum and arrival time">
  <img src="media/demo-trade.png" width="200" alt="Demo trade with a first-time tip">
</p>

## What you can try

The beginner path from the case study, clickable end to end:

1. **See the account before signing up.** A locked balance, the reward, one Registration button and a way into demo trading.
2. **Create an account.** Short form, clear errors (try `demo@bitlime.app` for the “already registered” case), Google / Apple / Telegram.
3. **Verify identity.** A checklist up front, document type, then a clear status.
4. **Try a demo trade.** 1,000 practice USDT, three tips that explain the order form, “you’ll get ≈ …” before you tap Buy, a confirmation sheet with the fee.
5. **Make a first deposit in four steps.** Method with explanations → coin → network sheet with confirmations, minimum and arrival time → address with QR, copy and share → status with network and TxID.
6. **Go further.** Markets with sector filters and high-risk labels, a pair page with candles, price alert and favorites, staking with estimated rewards and a lock warning on the first stake, assets by account or coin with a hide-balance mode.

All data is demo data. Nothing you type leaves the browser.

## Design system

Tokens come from the Figma file and live in [`src/styles.css`](src/styles.css):

| Token | Value | Use |
| --- | --- | --- |
| Background | `#0C1020` | app background |
| Surface | `#19203B` | cards, fields |
| Elevated | `#212C4D` | selected states, sheets |
| Brand lime | `#D5F24D` | brand and the main action only |
| Price up | `#A0DE28` | profit, growth |
| Price down | `#F86832` | loss, errors |

One font (Manrope), one icon set (Lucide). The brand lime never means profit or loss: price colours are separate.

Components are in [`src/ui`](src/ui/index.tsx) and documented in Storybook with their states: buttons (primary, secondary, ghost, disabled), inputs (default, filled, error, disabled), segmented controls and filter chips, pair rows with risk badges, first-time tips, bottom sheet, the floating tab bar and the candle chart.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · Motion · Lucide · Storybook · GitHub Pages

## Run locally

```bash
npm install
npm run dev          # prototype
npm run storybook    # component library
npm run build:all    # builds both into docs/ for GitHub Pages
```

## Structure

```
src/
  ui/          design system components
  screens/     Home, Onboarding (sign-up, verification), Deposit, Trade (+ Markets, Pair), Wallet (Earn, Stake, Assets, Academy)
  lib/         demo data and app state
  stories/     Storybook stories
docs/          built site served by GitHub Pages
```

## Credits

Research, UX, UI and code: [Anastasia Volkova](https://designportfoliov2-pink.vercel.app/). Built with Claude Code.

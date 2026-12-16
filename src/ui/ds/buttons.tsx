import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from './cx'

/* Buttons, as drawn in the Bitlime screens.
   primary      lime fill, navy text           Registration, Confirm, Continue, Trade, Share
   secondary    surface fill, light text       Back to Main, Skip, Unstake, More pairs, social sign-in
   tonal        elevated fill inside a card     Earn, Trade in a coin card; Good, Bad; Stake more pair
   dim          dark glass on the balance card  Send, Transfer
   sell         orange fill                    Sell on the trade screen
   destructive  dark red fill, red text        Log out
   inverse      navy fill on a light tip       Next, Got it
   link         lime text, no fill             Update quote, Use email code instead, Max, Log in
   quiet        muted text, no fill            Cancel order, Skip tips
   Sizes: lg 52 full-width actions, md 44 half-width actions, sm 32 inside cards, xs 28 chips.
   States drawn: default, disabled (Preliminary result), highlighted (I've paid under a tip).
   Pressed is not in the mockups: added for the live prototype. */

export type ButtonVariant = 'primary' | 'secondary' | 'tonal' | 'dim' | 'sell' | 'destructive' | 'inverse' | 'link' | 'quiet'
export type ButtonSize = 'lg' | 'md' | 'sm' | 'xs'

export type ButtonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  block?: boolean
  icon?: ReactNode
  chevron?: boolean
  highlighted?: boolean
  /** Shows a state in Storybook without interaction */
  forceState?: 'pressed'
} & ButtonHTMLAttributes<HTMLButtonElement>

const V: Record<ButtonVariant, string> = {
  primary: 'bg-lime text-bg disabled:bg-elevated disabled:text-faint',
  secondary: 'bg-surface text-ink disabled:bg-elevated disabled:text-faint',
  tonal: 'bg-elevated text-ink disabled:text-faint',
  dim: 'bg-bg/40 text-ink disabled:text-faint',
  sell: 'bg-down text-bg disabled:bg-elevated disabled:text-faint',
  destructive: 'bg-down/15 text-down disabled:opacity-40',
  inverse: 'bg-bg text-ink disabled:opacity-40',
  link: 'bg-transparent text-lime !px-0 !h-auto disabled:text-faint',
  quiet: 'bg-transparent text-muted !px-0 !h-auto disabled:text-faint',
}
const S: Record<ButtonSize, string> = {
  lg: 'h-[52px] px-6 text-[17px] gap-2',
  md: 'h-11 px-5 text-[15px] gap-2',
  sm: 'h-8 px-4 text-[13px] gap-1.5',
  xs: 'h-7 px-3 text-[12px] gap-1',
}
const PRESSED: Record<ButtonVariant, string> = {
  primary: 'brightness-90 scale-[.98]', secondary: 'bg-elevated scale-[.98]', tonal: 'bg-line scale-[.98]', dim: 'bg-bg/60 scale-[.98]', sell: 'brightness-90 scale-[.98]',
  destructive: 'bg-down/25 scale-[.98]', inverse: 'opacity-80 scale-[.98]', link: 'opacity-60', quiet: 'text-ink',
}
const ACTIVE: Record<ButtonVariant, string> = {
  primary: 'active:brightness-90 active:scale-[.98]', secondary: 'active:bg-elevated active:scale-[.98]', tonal: 'active:bg-line active:scale-[.98]', dim: 'active:bg-bg/60 active:scale-[.98]',
  sell: 'active:brightness-90 active:scale-[.98]', destructive: 'active:bg-down/25 active:scale-[.98]', inverse: 'active:opacity-80 active:scale-[.98]',
  link: 'active:opacity-60', quiet: 'active:text-ink',
}

export function Chevron({ className }: { className?: string }) {
  // The small filled triangle after "More pairs", "All markets"
  return <svg width="6" height="8" viewBox="0 0 6 8" aria-hidden className={className}><path d="M0 0l6 4-6 4z" fill="currentColor" /></svg>
}

export function Button({ variant = 'primary', size = 'lg', block, icon, chevron, highlighted, forceState, className, children, ...p }: ButtonProps) {
  return (
    <button
      className={cx(
        'relative inline-flex shrink-0 items-center justify-center rounded-full font-semibold whitespace-nowrap transition duration-150 disabled:cursor-not-allowed',
        S[size], V[variant], !p.disabled && ACTIVE[variant], forceState === 'pressed' && PRESSED[variant],
        highlighted && 'ring-2 ring-ink ring-offset-[3px] ring-offset-bg',
        block && 'w-full',
        className,
      )}
      {...p}
    >
      {icon}
      {children}
      {chevron && <Chevron className="ml-1.5" />}
    </button>
  )
}

/* Small chip-shaped action: Cancel all, Exit, Cancel. Active turns the text orange (orders are open). */
export function ChipButton({ active, tone = 'surface', className, children, ...p }: { active?: boolean; tone?: 'surface' | 'elevated' } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cx('inline-flex h-7 shrink-0 items-center rounded-full px-3 text-[12px] font-medium transition active:scale-95 disabled:opacity-40', active ? 'bg-down/15 text-down' : tone === 'elevated' ? 'bg-elevated text-ink' : 'bg-surface text-muted', className)} {...p}>
      {children}
    </button>
  )
}

/* Round icon button: back, history, help, close, share */
export function IconButton({ label, size = 'md', tone = 'surface', className, children, ...p }: { label: string; size?: 'md' | 'sm'; tone?: 'surface' | 'elevated' | 'plain' } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button aria-label={label} className={cx('grid shrink-0 place-items-center rounded-full text-ink transition active:scale-95', size === 'md' ? 'h-10 w-10' : 'h-8 w-8',
      tone === 'surface' && 'bg-surface active:bg-elevated', tone === 'elevated' && 'bg-elevated', tone === 'plain' && 'bg-transparent', className)} {...p}>
      {children}
    </button>
  )
}

/* Brand marks for social sign-in, drawn simply (not the official logos) */
export const SocialMark = {
  google: () => <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden><path d="M17 9.2c0-.6-.1-1.1-.2-1.6H9v3.1h4.5a3.9 3.9 0 0 1-1.7 2.5v2h2.7C16.1 13.8 17 11.7 17 9.2z" fill="#4285F4" /><path d="M9 17.3c2.3 0 4.2-.8 5.5-2.1l-2.7-2a5 5 0 0 1-7.5-2.7H1.5v2.1A8.3 8.3 0 0 0 9 17.3z" fill="#34A853" /><path d="M4.3 10.5a5 5 0 0 1 0-3.1V5.3H1.5a8.3 8.3 0 0 0 0 7.4z" fill="#FBBC05" /><path d="M9 4c1.3 0 2.4.4 3.3 1.3l2.4-2.4A8.3 8.3 0 0 0 1.5 5.3l2.8 2.1A5 5 0 0 1 9 4z" fill="#EA4335" /></svg>,
  apple: () => <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden><path d="M13.2 9.6c0-2.2 1.8-3.3 1.9-3.4a4.2 4.2 0 0 0-3.3-1.8c-1.4-.1-2.7.8-3.4.8s-1.8-.8-3-.8A4.4 4.4 0 0 0 1.7 6.7c-1.6 2.8-.4 6.9 1.1 9.1.8 1.1 1.7 2.3 2.9 2.3 1.1 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2a9.6 9.6 0 0 0 1.2-2.6 4 4 0 0 1-2.5-3.7zM10.9 2.9A4 4 0 0 0 11.8 0a4.1 4.1 0 0 0-2.7 1.4 3.8 3.8 0 0 0-1 2.8c1.1.1 2.1-.5 2.8-1.3z" fill="currentColor" /></svg>,
  telegram: () => <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden><circle cx="9" cy="9" r="9" fill="#2AABEE" /><path d="m4 8.8 8.8-3.4c.4-.1.8.1.6.8l-1.5 7c-.1.5-.4.6-.8.4l-2.3-1.7-1.1 1c-.1.1-.2.2-.5.2l.2-2.3 4.2-3.8c.2-.2 0-.3-.3-.1L6.1 10.1 3.9 9.4c-.5-.2-.5-.5.1-.6z" fill="#fff" /></svg>,
}

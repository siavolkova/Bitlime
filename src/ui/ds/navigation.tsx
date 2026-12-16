import { ChevronLeft, ScanLine, Search, User } from 'lucide-react'
import type { ReactNode } from 'react'
import { IconButton } from './buttons'
import { cx } from './cx'

/* Navigation: tab bar, top bar, home header, status bar.
   Tab bar: one active tab is a white capsule with icon and label, the others are icons.
   Pressed (not in the mockups): the icon brightens. */

/* ---------- Logo ---------- */
export function LogoMark({ size = 24 }: { size?: number }) {
  // Exported from the Figma header
  return <img src="./logo-mark.webp" alt="" width={size} height={size} className="shrink-0" />
}

/* ---------- Status bar ---------- */
export function StatusBar() {
  // Drawn only inside the desktop phone frame; on a real phone the system bar is there
  return (
    <div className="hidden h-[55px] shrink-0 items-center justify-between px-8 pt-1 text-[16px] font-semibold md:flex">
      <span className="tnum">9:41</span>
      <span className="flex items-center gap-1.5" aria-hidden>
        <svg width="18" height="11" viewBox="0 0 18 11"><g fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="6" rx="1" /><rect x="10" y="2.5" width="3" height="8.5" rx="1" /><rect x="15" y="0" width="3" height="11" rx="1" /></g></svg>
        <svg width="24" height="12" viewBox="0 0 24 12"><rect x=".5" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".45" /><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" /><rect x="22.5" y="4" width="1.5" height="4" rx=".75" fill="currentColor" opacity=".45" /></svg>
      </span>
    </div>
  )
}

/* ---------- Top bar ---------- */
export function TopBar({ title, onBack, right, left }: { title?: ReactNode; onBack?: () => void; right?: ReactNode; left?: ReactNode }) {
  return (
    <div className="relative flex h-14 shrink-0 items-center justify-between px-5">
      <div className="flex w-20 items-center">{onBack ? <IconButton label="Back" onClick={onBack}><ChevronLeft size={20} /></IconButton> : left}</div>
      <div className="absolute left-1/2 -translate-x-1/2 text-[17px] font-semibold whitespace-nowrap">{title}</div>
      <div className="flex w-20 items-center justify-end gap-2">{right}</div>
    </div>
  )
}

/* ---------- Tab bar (floating capsule) ---------- */
// Filled tab icons, drawn after the Figma tab bar
const I = {
  home: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><path d="M3 9.2 10 3l7 6.2V17a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1z" fill="currentColor" /></svg>,
  markets: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><rect x="3" y="10" width="4" height="7" rx="1" fill="currentColor" /><rect x="8" y="5" width="4" height="12" rx="1" fill="currentColor" /><rect x="13" y="8" width="4" height="9" rx="1" fill="currentColor" /></svg>,
  trade: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><circle cx="10" cy="10" r="8" fill="currentColor" /><path d="M6 8.3h7.5l-2-2M14 11.7H6.5l2 2" stroke="var(--tab-bg)" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  earn: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><circle cx="10" cy="10" r="8" fill="currentColor" /><path d="m5.5 12.5 3-3 2 2 4-4.2M11.5 7.3h3v3" stroke="var(--tab-bg)" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  assets: () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5V7H5.5a.5.5 0 0 0 0 1H17a1 1 0 0 1 1 1v6.5a1.5 1.5 0 0 1-1.5 1.5h-11A2.5 2.5 0 0 1 3 14.5z" fill="currentColor" /><circle cx="14.2" cy="12.4" r="1.2" fill="var(--tab-bg)" /></svg>,
}
const TABS = [
  { id: 'home', label: 'Main', Icon: I.home },
  { id: 'markets', label: 'Markets', Icon: I.markets },
  { id: 'trade', label: 'Trade', Icon: I.trade },
  { id: 'earn', label: 'Earn', Icon: I.earn },
  { id: 'assets', label: 'Assets', Icon: I.assets },
] as const
export type TabId = (typeof TABS)[number]['id']
export function TabBar({ active, onChange, floating = true }: { active: TabId | string; onChange?: (t: TabId) => void; floating?: boolean }) {
  return (
    <nav aria-label="Main" className={cx(floating ? 'absolute inset-x-5 bottom-[29px] z-30' : 'relative w-full', 'flex h-16 items-center justify-between rounded-full bg-elevated/95 p-[7px] shadow-[0_12px_40px_rgba(0,0,0,.45)] backdrop-blur')}>
      {TABS.map(({ id, label, Icon }) => {
        const on = active === id
        return (
          <button key={id} onClick={() => onChange?.(id)} aria-current={on ? 'page' : undefined} aria-label={label} style={{ ['--tab-bg' as string]: on ? '#EEF2FF' : '#212C4D' }}
            className={cx('flex h-[50px] items-center justify-center gap-2 rounded-full transition', on ? 'bg-ink px-5 text-bg' : 'w-12 text-muted hover:text-ink active:text-ink active:scale-95')}>
            <Icon />
            {on && <span className="text-[14px] font-semibold">{label}</span>}
          </button>
        )
      })}
    </nav>
  )
}


/* Home header: profile, logo, search, scan */
export function HomeHeader({ onProfile, onSearch }: { onProfile?: () => void; onSearch?: () => void }) {
  return (
    <div className="flex h-14 items-center justify-between">
      <IconButton label="Profile" onClick={onProfile} className="!h-[38px] !w-[38px]"><User size={17} fill="currentColor" /></IconButton>
      <span className="flex items-center gap-2 text-[22px] font-semibold"><LogoMark size={26} />Bitlime</span>
      <span className="flex gap-2"><IconButton label="Search" onClick={onSearch} className="!h-[38px] !w-[38px]"><Search size={17} strokeWidth={2.6} /></IconButton><IconButton label="Scan" className="!h-[38px] !w-[38px]"><ScanLine size={17} /></IconButton></span>
    </div>
  )
}

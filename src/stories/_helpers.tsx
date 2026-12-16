import type { ReactNode } from 'react'

/* Story layout helpers: a caption saying where the element is used in the screens */
export function Note({ used, children }: { used: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      {children}
      <div className="text-[11px] text-faint">{used}</div>
    </div>
  )
}
export const Stack = ({ children, gap = 'gap-6' }: { children: ReactNode; gap?: string }) => <div className={`flex flex-col ${gap}`}>{children}</div>
export const Row = ({ children }: { children: ReactNode }) => <div className="flex items-center gap-2">{children}</div>
export const coin = (sym: string, size = 36) => <img src={`./coins/${sym.toLowerCase()}.webp`} alt="" width={size} height={size} className="shrink-0 rounded-full" />

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Body of a screen. Full width on phones; centered at --content-max (set by AppShell) on larger screens. */
export function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <main
      className={cn(
        'mx-auto flex w-full max-w-(--content-max) flex-1 flex-col gap-4 px-4 py-4 md:px-8 md:py-6',
        className,
      )}
    >
      {children}
    </main>
  )
}

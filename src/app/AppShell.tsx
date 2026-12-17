import type { CSSProperties } from 'react'
import { matchPath, Outlet, useLocation } from 'react-router'
import { BottomNav } from '@/components/BottomNav'
import { DemoPanel } from '@/components/DemoPanel'
import { SideNav } from '@/components/SideNav'
import { Toaster } from '@/components/ui/sonner'
import { AfterMeetupPrompt } from '@/screens/groups/AfterMeetupPrompt'

/** Screens without navigation (before you sign in, and the setup step right after) */
const NO_NAV = ['/', '/signup', '/login', '/setup']
/** List screens that use the full width for a grid of cards */
const WIDE = ['/home', '/groups']
/** Forms and detail screens that switch to two columns on laptops */
const MEDIUM = ['/create', '/plans/:id', '/plans/:id/joined', '/profile', '/chat/:id']

function contentMaxFor(pathname: string, showNav: boolean) {
  if (!showNav) return '28rem'
  if (WIDE.includes(pathname)) return '72rem'
  if (MEDIUM.some((pattern) => matchPath(pattern, pathname))) return '58rem'
  return '42rem'
}

/**
 * Wraps every screen and adapts to the screen size:
 * - Phones (under 768px): full screen with the bottom tab bar.
 * - Tablets and laptops: a sidebar on the left and content centered at a readable width.
 *   Lists (Home, My Groups) go wide with a grid of cards; forms and details use two columns.
 * ScreenHeader and Screen read the width from --content-max.
 */
export function AppShell() {
  const { pathname } = useLocation()
  const showNav = !NO_NAV.includes(pathname)
  const contentMax = contentMaxFor(pathname, showNav)
  return (
    <div className="min-h-dvh bg-background md:flex">
      {showNav && <SideNav />}
      <div
        className="relative flex min-h-dvh min-w-0 flex-1 flex-col"
        style={{ '--content-max': contentMax } as CSSProperties}
      >
        <Outlet />
        {showNav && <BottomNav />}
      </div>
      <AfterMeetupPrompt />
      <DemoPanel />
      <Toaster />
    </div>
  )
}

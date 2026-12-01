import { Link, NavLink } from 'react-router'
import { PlusIcon, UsersIcon } from 'lucide-react'
import { NAV_TABS } from '@/components/NavTabs'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/**
 * Sidebar on tablets and laptops (768px and up). Same three sections as the phone tab bar, in the
 * same order, so the app feels the same on every device (Apple HIG tab-bars: a tab bar becomes a
 * sidebar on larger screens). Create a plan stays one click away on every screen (feedback 5).
 */
export function SideNav() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-6 border-r bg-sidebar px-3 py-5 md:flex lg:w-64">
      <Link
        to="/home"
        className="flex min-h-11 items-center gap-2 rounded-lg px-3 font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <UsersIcon className="size-4" aria-hidden />
        </span>
        Campus Connect
      </Link>

      <nav aria-label="Main">
        <ul className="grid gap-1">
          {NAV_TABS.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50',
                    isActive && 'bg-accent text-accent-foreground',
                  )
                }
              >
                <Icon className="size-5" aria-hidden />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <Button variant="outline" size="lg" asChild className="w-full">
        <Link to="/create">
          <PlusIcon aria-hidden /> Create a plan
        </Link>
      </Button>
    </aside>
  )
}

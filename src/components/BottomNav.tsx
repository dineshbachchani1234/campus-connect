import { NavLink } from 'react-router'
import { NAV_TABS } from '@/components/NavTabs'
import { cn } from '@/lib/utils'

/** Bottom tab bar on phones. Tablets and laptops get the SideNav instead. */
export function BottomNav() {
  return (
    <nav aria-label="Main" className="sticky bottom-0 z-10 border-t bg-background/95 backdrop-blur md:hidden">
      <ul className="grid grid-cols-3">
        {NAV_TABS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:bg-accent',
                  isActive && 'text-primary',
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
  )
}

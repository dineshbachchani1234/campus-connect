import { Link, Navigate } from 'react-router'
import { BadgeCheckIcon, BookOpenIcon, CalendarDaysIcon, CoffeeIcon, DumbbellIcon, UsersIcon } from 'lucide-react'
import { AuthLayout } from '@/components/AuthLayout'
import { Button } from '@/components/ui/button'
import { useLongPress } from '@/hooks/useLongPress'
import { useDemoMode } from '@/lib/demoMode'
import { useAppStore } from '@/store/useAppStore'

/** A small group with the activities it meets for. Decorative only. */
function Illustration() {
  const satellite = 'absolute flex size-12 items-center justify-center rounded-full border bg-card shadow-sm'
  return (
    <div className="relative size-40" aria-hidden>
      <span className="absolute inset-6 flex items-center justify-center rounded-full bg-secondary">
        <UsersIcon className="size-12 text-foreground" strokeWidth={1.5} />
      </span>
      <span className={`${satellite} top-0 left-1/2 -translate-x-1/2`}>
        <BookOpenIcon className="size-5" />
      </span>
      <span className={`${satellite} bottom-1 left-0`}>
        <CoffeeIcon className="size-5" />
      </span>
      <span className={`${satellite} right-0 bottom-1`}>
        <DumbbellIcon className="size-5" />
      </span>
    </div>
  )
}

// T3 sheet 1: app name, tagline, Get started, I already have an account. Owner: Furqan.
// Apple HIG managing-accounts: say what the app is for before asking people to sign up.
export function Splash() {
  const user = useAppStore((s) => s.user)
  // Facilitator shortcut: hold the app name to open the demo panel, like a screen title elsewhere
  const longPress = useLongPress(() => useDemoMode.getState().openPanel())

  if (user) return <Navigate to="/home" replace />

  return (
    <AuthLayout>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 pt-14 pb-8 md:max-w-none md:px-8 md:pt-10 md:pb-10">
        <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center md:flex-none md:items-start md:gap-3 md:text-left">
          {/* On larger screens the brand panel shows the picture and the three points */}
          <div className="md:hidden">
            <Illustration />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight select-none" {...longPress}>
              <span className="md:hidden">Campus Connect</span>
              <span className="hidden md:inline">Welcome to Campus Connect</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              <span className="md:hidden">Find your people on campus.</span>
              <span className="hidden md:inline">Create an account or log in to see plans on your campus days.</span>
            </p>
          </div>
          <ul className="w-full max-w-xs space-y-3 text-left md:hidden">
            <li className="flex items-start gap-3">
              <CalendarDaysIcon className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden />
              Plans only on the days you're on campus
            </li>
            <li className="flex items-start gap-3">
              <UsersIcon className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden />
              Small groups for studying, lunch or the gym
            </li>
            <li className="flex items-start gap-3">
              <BadgeCheckIcon className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
              Only verified Northeastern students
            </li>
          </ul>
        </div>

        <div className="grid gap-3 pt-8">
          <Button size="xl" asChild>
            <Link to="/signup">Get started</Link>
          </Button>
          <Button size="xl" variant="outline" asChild>
            <Link to="/login">I already have an account</Link>
          </Button>
        </div>
      </main>
    </AuthLayout>
  )
}

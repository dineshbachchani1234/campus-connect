import { useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { CheckIcon, LogOutIcon, ShieldCheckIcon } from 'lucide-react'
import { ClassListEditor } from '@/components/ClassListEditor'
import { Screen } from '@/components/Screen'
import { ScreenHeader } from '@/components/ScreenHeader'
import { ScheduleFields } from '@/components/ScheduleFields'
import { VerifiedBadge } from '@/components/VerifiedBadge'
import { Button } from '@/components/ui/button'
import { DAYS, TIME_WINDOWS, type Day, type TimeWindow } from '@/lib/types'
import { useAppStore } from '@/store/useAppStore'

// Profile: campus days, hours, classes, log out. Owner: Dinesh (issue #14).
// Campus days and hours drive the default Home feed (design principle 1),
// and classes drive "shares your class" on plans (principle 2).

const sameSet = <T,>(a: T[], b: T[]) => a.length === b.length && a.every((x) => b.includes(x))

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 rounded-xl border bg-card p-4" aria-label={title}>
      <h2 className="font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export function Profile() {
  const user = useAppStore((s) => s.user)
  const joinedCount = useAppStore((s) => s.joinedPlanIds.length)
  const groupCount = useAppStore((s) => s.groups.length)
  const updateProfile = useAppStore((s) => s.updateProfile)
  const logOut = useAppStore((s) => s.logOut)
  const navigate = useNavigate()

  const [days, setDays] = useState<Day[]>(user?.campusDays ?? [])
  const [times, setTimes] = useState<TimeWindow[]>(user?.timeWindows ?? [])

  if (!user) return null

  const scheduleChanged = !sameSet(days, user.campusDays) || !sameSet(times, user.timeWindows)
  const scheduleError =
    days.length === 0 ? 'Pick at least one day.' : times.length === 0 ? 'Pick at least one time of day.' : undefined

  const saveSchedule = () => {
    if (scheduleError) return
    if (!scheduleChanged) {
      toast.info('Nothing to save yet', { description: 'Change your days or times first.' })
      return
    }
    const ordered = DAYS.filter((d) => days.includes(d))
    updateProfile({ campusDays: ordered, timeWindows: TIME_WINDOWS.filter((t) => times.includes(t)) })
    toast.success(`Saved. Your feed now shows plans on ${ordered.join(', ')}.`)
  }

  const addClass = (code: string) => {
    updateProfile({ classes: [...user.classes, code] })
    toast.success(`Added ${code}`)
  }

  const removeClass = (code: string) => {
    updateProfile({ classes: user.classes.filter((c) => c !== code) })
    toast(`Removed ${code}`, {
      action: {
        label: 'Undo',
        onClick: () => updateProfile({ classes: [...(useAppStore.getState().user?.classes ?? []), code] }),
      },
    })
  }

  const initials = user.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <>
      <ScreenHeader title="Profile" />
      {/* Laptops: your schedule on the left, classes and account on the right */}
      <Screen className="lg:grid lg:grid-cols-2 lg:content-start lg:items-start lg:gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <span
              className="flex size-14 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-semibold text-accent-foreground"
              aria-hidden
            >
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold">{user.name}</p>
              <p className="truncate text-sm text-muted-foreground">{user.email}</p>
              <VerifiedBadge label="Verified Northeastern student" />
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            {joinedCount} {joinedCount === 1 ? 'plan' : 'plans'} joined · {groupCount} weekly{' '}
            {groupCount === 1 ? 'group' : 'groups'}
          </p>

          <Card title="When you are on campus">
            <p className="-mt-2 text-sm text-muted-foreground">Your Home feed starts with these days and hours.</p>
            <ScheduleFields days={days} times={times} onDaysChange={setDays} onTimesChange={setTimes} />
            {scheduleChanged && scheduleError && (
              <p className="text-sm text-destructive" role="alert">
                {scheduleError}
              </p>
            )}
            {/* Feedback: Save changes has to stand out, so it is a full primary button that never looks greyed out */}
            {scheduleChanged && !scheduleError && (
              <p className="text-sm font-medium text-primary" role="status">
                You have unsaved changes.
              </p>
            )}
            <div className="flex flex-wrap gap-2 border-t pt-4">
              <Button
                onClick={saveSchedule}
                disabled={!!scheduleError}
                className="h-11 flex-1 px-6 text-base sm:flex-none"
              >
                <CheckIcon aria-hidden /> Save changes
              </Button>
              {scheduleChanged && (
                <Button
                  variant="outline"
                  className="h-11 px-5 text-base"
                  onClick={() => {
                    setDays(user.campusDays)
                    setTimes(user.timeWindows)
                  }}
                >
                  Cancel
                </Button>
              )}
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-4">
          <Card title="Your classes">
            <p className="-mt-2 text-sm text-muted-foreground">
              We use these to show who shares a class with you. Only the course code is shown.
            </p>
            <ClassListEditor classes={user.classes} onAdd={addClass} onRemove={removeClass} />
          </Card>

          <div className="flex gap-3 rounded-xl border border-success/30 bg-success/5 p-4 text-sm">
            <ShieldCheckIcon className="size-5 shrink-0 text-success" aria-hidden />
            <p>
              Only verified Northeastern students can see your plans. We never show where you live, just the campus spot
              you pick for a plan.
            </p>
          </div>

          <Button
            variant="outline"
            size="xl"
            onClick={() => {
              logOut()
              toast.info('You are logged out')
              navigate('/')
            }}
          >
            <LogOutIcon /> Log out
          </Button>
        </div>
      </Screen>
    </>
  )
}

import { useState } from 'react'
import { Link } from 'react-router'
import { CheckIcon, CrownIcon } from 'lucide-react'
import { PlanCard } from '@/components/PlanCard'
import { DAY_NAME, formatTime } from '@/lib/plans'
import { DAYS, type Day, type Plan } from '@/lib/types'
import { cn } from '@/lib/utils'

interface Props {
  plans: Plan[]
  joinedPlanIds: string[]
  campusDays: Day[]
}

/** Today as Mon..Sun (getDay() starts the week on Sunday) */
const today = (): Day => DAYS[(new Date().getDay() + 6) % 7]

/**
 * Calendar view of the week for Home.
 * - Wide screens: seven columns, Monday to Sunday, with each plan in its time slot order.
 * - Phones and tablets: a strip of days to pick from, then that day's plans as cards.
 * Your campus days are marked, and plans you host or joined keep the same colors as in the list.
 */
export function WeekView({ plans, joinedPlanIds, campusDays }: Props) {
  const byDay = (day: Day) => plans.filter((p) => p.day === day).sort((a, b) => a.startTime.localeCompare(b.startTime))
  const firstWithPlans = DAYS.find((d) => byDay(d).length > 0)
  const [selected, setSelected] = useState<Day>(byDay(today()).length > 0 ? today() : (firstWithPlans ?? today()))
  const selectedPlans = byDay(selected)

  return (
    <>
      {/* Seven columns on wide screens */}
      <div className="hidden grid-cols-7 gap-2 xl:grid" role="list" aria-label="This week">
        {DAYS.map((day) => {
          const dayPlans = byDay(day)
          const onCampus = campusDays.includes(day)
          return (
            <section
              key={day}
              role="listitem"
              aria-label={`${DAY_NAME[day]}, ${dayPlans.length} ${dayPlans.length === 1 ? 'plan' : 'plans'}`}
              className={cn(
                'flex min-h-64 flex-col gap-2 rounded-xl border p-2',
                onCampus ? 'bg-card' : 'bg-muted/40',
                day === today() && 'border-primary/60 ring-2 ring-primary/15',
              )}
            >
              <header className="flex items-baseline justify-between px-1 pt-1">
                <span className="font-semibold">{day}</span>
                <span className="text-xs text-muted-foreground">
                  {day === today() ? 'Today' : onCampus ? 'On campus' : ''}
                </span>
              </header>
              {dayPlans.length === 0 ? (
                <p className="px-1 text-xs text-muted-foreground">No plans</p>
              ) : (
                dayPlans.map((plan) => <MiniPlan key={plan.id} plan={plan} joined={joinedPlanIds.includes(plan.id)} />)
              )}
            </section>
          )
        })}
      </div>

      {/* Day strip on phones and tablets */}
      <div className="grid gap-4 xl:hidden">
        <div role="tablist" aria-label="Pick a day" className="grid grid-cols-7 gap-1.5">
          {DAYS.map((day) => {
            const count = byDay(day).length
            const active = day === selected
            return (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`${DAY_NAME[day]}, ${count} ${count === 1 ? 'plan' : 'plans'}${campusDays.includes(day) ? ', on campus' : ''}`}
                onClick={() => setSelected(day)}
                className={cn(
                  'flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl border text-sm transition-colors outline-none',
                  'hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50',
                  active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card',
                  !active && !campusDays.includes(day) && 'bg-muted/40 text-muted-foreground',
                )}
              >
                <span className="font-semibold">{day}</span>
                <span className={cn('text-xs', active ? 'text-primary-foreground/85' : 'text-muted-foreground')}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>
        <section role="tabpanel" aria-label={DAY_NAME[selected]} className="grid gap-3">
          <h2 className="text-sm font-semibold text-muted-foreground">
            {DAY_NAME[selected]} · {selectedPlans.length} {selectedPlans.length === 1 ? 'plan' : 'plans'}
          </h2>
          {selectedPlans.length === 0 ? (
            <p className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
              No plans on {DAY_NAME[selected]} with your filters.{' '}
              <Link to="/create" className="font-medium text-primary underline-offset-4 hover:underline">
                Create one
              </Link>
            </p>
          ) : (
            <ul className="grid gap-3 md:grid-cols-2">
              {selectedPlans.map((plan) => (
                <li key={plan.id}>
                  <PlanCard plan={plan} joined={joinedPlanIds.includes(plan.id)} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}

/** A small plan block inside a day column */
function MiniPlan({ plan, joined }: { plan: Plan; joined: boolean }) {
  const hosting = plan.hostId === 'me'
  return (
    <Link
      to={`/plans/${plan.id}`}
      className={cn(
        'block rounded-lg border bg-background p-2 text-xs shadow-xs transition-colors outline-none',
        'hover:border-primary/50 focus-visible:ring-3 focus-visible:ring-ring/50',
        hosting && 'border-l-4 border-l-primary bg-primary/5',
        joined && !hosting && 'border-success/50 bg-success/5',
      )}
    >
      <span className="flex items-center gap-1 font-medium text-muted-foreground">
        {formatTime(plan.startTime)}
        {hosting && <CrownIcon className="size-3 text-primary" aria-label="Your plan" />}
        {joined && !hosting && <CheckIcon className="size-3 text-success" aria-label="You're going" />}
      </span>
      <span className="mt-0.5 block text-sm leading-tight font-semibold text-foreground">{plan.title}</span>
      <span className="mt-0.5 block truncate text-muted-foreground">{plan.place}</span>
      <span className="mt-1 block text-muted-foreground">{plan.attendeeIds.length} going</span>
    </Link>
  )
}

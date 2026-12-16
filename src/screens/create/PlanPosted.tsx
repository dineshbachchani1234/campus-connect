import { Link, useSearchParams } from 'react-router'
import { ClockIcon, GlobeIcon, InfoIcon, LockIcon, MapPinIcon, PartyPopperIcon, UsersIcon } from 'lucide-react'
import { Screen } from '@/components/Screen'
import { ScreenHeader } from '@/components/ScreenHeader'
import { EmptyState } from '@/components/StateViews'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { usePlan } from '@/hooks/usePlan'
import { ACTIVITY_LABEL, DAY_NAME, endTime, formatTime, matchesFilters } from '@/lib/plans'
import { DAYS, type Day } from '@/lib/types'
import { useAppStore } from '@/store/useAppStore'

// T3 sheet 3: summary, who can see it, View plan, Back to home. Owner: Furqan.
// Feedback 4: a clear confirmation after posting (with the toast from Create a plan).
// Done when: the plan shows up on Home. If your filters would hide it, we say so here.
export function PlanPosted() {
  const { plan } = usePlan()
  const filters = useAppStore((s) => s.filters)
  // Create a plan adds ?days=Mon,Wed when one plan was posted for each of several days
  const [params] = useSearchParams()
  const postedDays = (params.get('days') ?? '').split(',').filter((d): d is Day => DAYS.includes(d as Day))

  if (!plan) {
    return (
      <>
        <ScreenHeader title="Plan posted" back="/home" />
        <Screen>
          <EmptyState
            title="This plan is gone"
            body="It may have been cancelled."
            action={
              <Button asChild>
                <Link to="/home">Back to Campus Plans</Link>
              </Button>
            }
          />
        </Screen>
      </>
    )
  }

  const hiddenOnHome = !matchesFilters(plan, filters)

  return (
    <>
      <ScreenHeader title="Plan posted" back="/home" />
      <Screen className="gap-6 pb-8">
        {/* Success moment */}
        <section className="flex flex-col items-center gap-3 pt-4 text-center" role="status">
          <span className="flex size-16 items-center justify-center rounded-full bg-success/15 text-success">
            <PartyPopperIcon className="size-8" aria-hidden />
          </span>
          <h2 className="text-2xl font-semibold">
            {postedDays.length > 1 ? `Your ${postedDays.length} plans are up!` : 'Your plan is up!'}
          </h2>
          <p className="text-muted-foreground">
            {postedDays.length > 1
              ? `One for each day: ${postedDays.map((d) => DAY_NAME[d]).join(', ')}. You're going to all of them.`
              : "You're going. Others can join until it fills up."}
          </p>
        </section>

        {/* Summary card */}
        <section aria-label="Plan summary" className="space-y-3 rounded-xl border bg-card p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{ACTIVITY_LABEL[plan.activity]}</Badge>
            {plan.classTag && <Badge variant="outline">{plan.classTag}</Badge>}
          </div>
          <p className="text-lg leading-tight font-semibold">
            {plan.title} <span className="font-normal text-muted-foreground">at {plan.place}</span>
          </p>
          <ul className="space-y-1.5 text-sm">
            <li className="flex items-start gap-2">
              <ClockIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
              {postedDays.length > 1 ? postedDays.join(', ') : DAY_NAME[plan.day]}, {formatTime(plan.startTime)} to{' '}
              {endTime(plan.startTime, plan.durationMin)}
            </li>
            <li className="flex items-start gap-2">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
              {plan.placeDetail ? `${plan.place}, ${plan.placeDetail}` : plan.place}
            </li>
            <li className="flex items-start gap-2">
              <UsersIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
              Up to {plan.maxSize} people, including you
            </li>
          </ul>
          <p className="flex items-start gap-2 border-t pt-3 text-sm font-medium">
            {plan.visibility === 'class' ? (
              <LockIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
            ) : (
              <GlobeIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
            )}
            {plan.visibility === 'class' ? `Visible to your ${plan.classTag} class` : 'Visible to all NU students'}
          </p>
        </section>

        {hiddenOnHome && (
          <p className="flex gap-3 rounded-xl border bg-muted/50 p-4 text-sm">
            <InfoIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
            <span>
              Your Home filters hide {DAY_NAME[plan.day]} at {formatTime(plan.startTime)}, so this plan will not show
              there until you change them. Others still see it.
            </span>
          </p>
        )}

        <div className="mt-auto grid gap-3 md:mt-2">
          <Button size="xl" asChild>
            <Link to={`/plans/${plan.id}`}>
              {postedDays.length > 1 ? `View the ${DAY_NAME[plan.day]} plan` : 'View plan'}
            </Link>
          </Button>
          <Button size="xl" variant="outline" asChild>
            <Link to="/home">Back to Campus Plans</Link>
          </Button>
        </div>
      </Screen>
    </>
  )
}

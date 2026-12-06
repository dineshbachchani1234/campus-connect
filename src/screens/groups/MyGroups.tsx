import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import { PlusIcon, RepeatIcon } from 'lucide-react'
import { GroupCard } from '@/components/GroupCard'
import { Screen } from '@/components/Screen'
import { ScreenHeader } from '@/components/ScreenHeader'
import { EmptyState } from '@/components/StateViews'
import { Button } from '@/components/ui/button'
import { formatTime } from '@/lib/plans'
import { useAppStore } from '@/store/useAppStore'

// T3 sheet 4: standing weekly groups, next session with reminder, create a plan. Owner: Furqan.
// Task 2: after "Yes, make it weekly" the new group is marked "Just added" so testers find it without help.
// Feedback 4: the reminder switch confirms with a toast. Feedback 5: Create a plan stays prominent here too.
export function MyGroups() {
  const groups = useAppStore((s) => s.groups)
  const plans = useAppStore((s) => s.plans)
  const joinedPlanIds = useAppStore((s) => s.joinedPlanIds)
  const openMeetupPrompt = useAppStore((s) => s.openMeetupPrompt)
  const newGroupId = (useLocation().state as { newGroupId?: string } | null)?.newGroupId
  const newRef = useRef<HTMLLIElement>(null)

  // Plans you went to that met, where you chose "Not now" on the weekly prompt
  const readyToRepeat = plans.filter(
    (p) => p.status === 'met' && joinedPlanIds.includes(p.id) && !groups.some((g) => g.planId === p.id),
  )

  useEffect(() => {
    newRef.current?.scrollIntoView({ block: 'nearest' })
  }, [newGroupId])

  return (
    <>
      <ScreenHeader
        title="My Groups"
        subtitle={<p className="text-sm text-muted-foreground">The plans you meet every week.</p>}
      />
      <Screen className="gap-6 pb-8">
        <div className="space-y-2 md:flex md:items-center md:gap-4 md:space-y-0">
          <Button size="xl" asChild className="md:w-fit md:shrink-0 md:px-6">
            <Link to="/create">
              <PlusIcon aria-hidden /> Create a plan
            </Link>
          </Button>
          <p className="text-center text-sm text-muted-foreground md:text-left">
            Every group starts as a plan. Join one, then tap Make it weekly on its page.
          </p>
        </div>

        {readyToRepeat.length > 0 && (
          <section aria-labelledby="ready-heading" className="grid gap-3">
            <h2 id="ready-heading" className="text-sm font-semibold text-muted-foreground">
              Ready to make weekly
            </h2>
            <ul className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
              {readyToRepeat.map((p) => (
                <li key={p.id} className="grid gap-3 rounded-xl border border-dashed p-4">
                  <div>
                    <p className="font-semibold">{p.title}</p>
                    <p className="text-sm text-muted-foreground">
                      Met {p.day} {formatTime(p.startTime)} at {p.place}
                    </p>
                  </div>
                  <Button variant="outline" onClick={() => openMeetupPrompt(p.id)}>
                    <RepeatIcon aria-hidden /> Make it weekly
                  </Button>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="groups-heading" className="grid gap-3">
          <h2 id="groups-heading" className="text-sm font-semibold text-muted-foreground">
            Weekly groups · {groups.length}
          </h2>
          {/* Newest first, so a group you just made is at the top */}
          {groups.length === 0 ? (
            <EmptyState
              title="No weekly groups yet"
              body="Join a plan, then tap Make it weekly on its page. We also ask after a plan meets."
              action={
                <Button variant="outline" asChild>
                  <Link to="/home">Find a plan on Campus Plans</Link>
                </Button>
              }
            />
          ) : (
            <ul className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
              {[...groups].reverse().map((g) => (
                <li key={g.id} ref={g.id === newGroupId ? newRef : undefined}>
                  <GroupCard group={g} isNew={g.id === newGroupId} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </Screen>
    </>
  )
}

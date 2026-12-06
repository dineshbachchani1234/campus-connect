import { useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { BellIcon, MapPinIcon, MessageCircleIcon, RepeatIcon } from 'lucide-react'
import { AvatarStack } from '@/components/AvatarStack'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { DAY_NAME, formatTime, personById } from '@/lib/plans'
import { useAppStore } from '@/store/useAppStore'

/** ["Saravjit", "Furqan", "Akash"] -> "Saravjit, Furqan and Akash" */
const joinNames = (names: string[]) =>
  names.length <= 1 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`

// T3 sheet 4: pops up after the session ends. "Make this weekly?" Owner: Furqan.
// Opens on any screen whenever store.meetupPromptPlanId is set (demo panel, Plan details or My Groups).
// Feedback #4: says exactly what "weekly" will do before the tap, then confirms with a toast.
export function AfterMeetupPrompt() {
  const planId = useAppStore((s) => s.meetupPromptPlanId)
  const plan = useAppStore((s) => s.plans.find((p) => p.id === planId))
  const alreadyWeekly = useAppStore((s) => s.groups.some((g) => g.planId === planId))
  const makeWeekly = useAppStore((s) => s.makeWeekly)
  const dismiss = useAppStore((s) => s.dismissMeetupPrompt)
  const navigate = useNavigate()

  // Keep the last plan so the text does not go blank while the dialog animates out
  const [shown, setShown] = useState(plan)
  if (plan && plan !== shown) setShown(plan)

  const others = shown?.attendeeIds.filter((id) => id !== 'me') ?? []
  const firstNames = others.map((id) => personById(id)?.name.split(' ')[0]).filter((n): n is string => !!n)

  const accept = () => {
    if (!plan) return
    const group = makeWeekly(plan.id)
    if (alreadyWeekly) toast.info('This is already a weekly group.')
    else toast.success('Weekly group created. Reminder is on.')
    // My Groups marks this one as "Just added" so it is easy to spot
    navigate('/groups', { state: { newGroupId: group?.id } })
  }

  return (
    <Dialog open={!!plan} onOpenChange={(open) => !open && dismiss()}>
      <DialogContent className="gap-5 p-5">
        <DialogHeader className="items-center gap-3 pt-2 text-center">
          {others.length > 0 && <AvatarStack ids={[...others, 'me']} />}
          {/* Opened after the meetup, or from the plan page before it has met */}
          <DialogDescription className="text-base">
            {shown?.status === 'met' ? (
              <>
                Your {shown.title.toLowerCase()} just ended.
                {firstNames.length > 0 && <> You met {joinNames(firstNames)}.</>}
              </>
            ) : (
              <>
                You're going to {shown?.title.toLowerCase()}
                {firstNames.length > 0 && <> with {joinNames(firstNames)}</>}.
              </>
            )}
          </DialogDescription>
          <DialogTitle className="text-xl leading-tight font-semibold">Make this a weekly group?</DialogTitle>
        </DialogHeader>

        {/* What "weekly" means, so nobody has to guess before tapping */}
        {shown && (
          <section aria-label="What happens if you make it weekly" className="rounded-xl border bg-card p-4">
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5 text-base font-medium">
                <RepeatIcon className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden />
                Every {DAY_NAME[shown.day]} at {formatTime(shown.startTime)}
              </li>
              <li className="flex items-start gap-2.5 text-base font-medium">
                <MapPinIcon className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden />
                {shown.place}
              </li>
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <BellIcon className="mt-0.5 size-4 shrink-0" aria-hidden />A reminder before each one
              </li>
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <MessageCircleIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
                Same group chat, saved in My Groups
              </li>
            </ul>
          </section>
        )}

        {/* One strong button on top, a calm way out below it (Apple alerts: default button at the top of a stack) */}
        <div className="grid gap-3">
          <Button size="xl" onClick={accept}>
            <RepeatIcon aria-hidden /> Yes, make it weekly
          </Button>
          <div className="space-y-1.5">
            <Button size="xl" variant="outline" onClick={dismiss}>
              Not now
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              No rush. You can make it weekly later from the plan's page.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

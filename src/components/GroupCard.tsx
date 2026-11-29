import { Link } from 'react-router'
import { toast } from 'sonner'
import { BellIcon, BellOffIcon, CalendarClockIcon, ChevronRightIcon, MapPinIcon, RepeatIcon } from 'lucide-react'
import { AvatarStack } from '@/components/AvatarStack'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { formatDate, nextOccurrence } from '@/lib/calendar'
import { formatTime } from '@/lib/plans'
import type { Group } from '@/lib/types'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/store/useAppStore'

/**
 * A standing weekly group in My Groups. The top opens the group chat; the bottom
 * shows the next session and the reminder switch (a switch cannot sit inside a link).
 */
export function GroupCard({ group, isNew = false }: { group: Group; isNew?: boolean }) {
  const setReminder = useAppStore((s) => s.setReminder)
  const next = nextOccurrence(group.day, group.startTime)
  const nextLabel = `${formatDate(next)}, ${formatTime(group.startTime)}`
  const switchId = `reminder-${group.id}`

  const toggleReminder = (on: boolean) => {
    setReminder(group.id, on)
    if (on) toast.success(`Reminder on for ${group.name}`, { description: `We'll remind you before ${nextLabel}.` })
    else toast(`Reminder off for ${group.name}`, { description: 'You can turn it back on anytime.' })
  }

  return (
    <article
      aria-labelledby={`${group.id}-name`}
      className={cn('rounded-xl border bg-card shadow-sm', isNew && 'border-primary/50 ring-3 ring-primary/15')}
    >
      <Link
        to={`/chat/${group.planId}`}
        className="group/card block rounded-t-xl p-4 transition-colors outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            {isNew && (
              <span className="mb-1.5 inline-flex rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                Just added
              </span>
            )}
            <p id={`${group.id}-name`} className="text-base font-semibold">
              {group.name}
            </p>
          </div>
          <ChevronRightIcon
            className="mt-0.5 size-5 shrink-0 text-muted-foreground transition-transform group-hover/card:translate-x-0.5"
            aria-hidden
          />
        </div>
        <div className="mt-2 grid gap-1 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <RepeatIcon className="size-4" aria-hidden /> Weekly, {group.day} {formatTime(group.startTime)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPinIcon className="size-4" aria-hidden /> {group.place}
          </span>
          <span className="mt-1 inline-flex items-center gap-2">
            <AvatarStack ids={group.memberIds} />
            {group.memberIds.length} members · Open group chat
          </span>
        </div>
      </Link>

      {/* Next session, set apart from the details above */}
      <div className="grid gap-1 rounded-b-xl border-t bg-muted/50 px-4 py-3">
        <p className="inline-flex items-center gap-2 text-sm">
          <CalendarClockIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          <span>
            <span className="font-semibold">Next:</span> {nextLabel}
          </span>
        </p>
        <Label htmlFor={switchId} className="flex min-h-11 cursor-pointer items-center gap-2 font-normal">
          {group.reminderOn ? (
            <BellIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          ) : (
            <BellOffIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          )}
          <span className="flex-1 text-sm">
            Reminder<span className="sr-only"> for {group.name}</span>
          </span>
          {/* State in words too, not only the switch position */}
          <span className="text-sm text-muted-foreground" aria-hidden>
            {group.reminderOn ? 'On' : 'Off'}
          </span>
          <Switch id={switchId} checked={group.reminderOn} onCheckedChange={toggleReminder} />
        </Label>
      </div>
    </article>
  )
}

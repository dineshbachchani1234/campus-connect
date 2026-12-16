import { meFirst, personById } from '@/lib/plans'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/store/useAppStore'

const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

/** Small overlapping circles with initials, for "who is going" */
export function AvatarStack({ ids, max = 4 }: { ids: string[]; max?: number }) {
  // Your own circle shows your initials, not a "Y" for You
  const myName = useAppStore((s) => s.user?.name) ?? 'You'
  const shown = meFirst(ids).slice(0, max)
  const extra = ids.length - shown.length
  return (
    <div className="flex -space-x-2" aria-hidden>
      {shown.map((id) => {
        const name = id === 'me' ? myName : (personById(id)?.name ?? '?')
        return (
          <span
            key={id}
            className={cn(
              'flex size-7 items-center justify-center rounded-full border-2 border-background text-[10px] font-semibold',
              // Your own circle is filled, so you can spot yourself in the group
              id === 'me' ? 'relative z-10 bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground',
            )}
          >
            {initials(name)}
          </span>
        )
      })}
      {extra > 0 && (
        <span className="flex size-7 items-center justify-center rounded-full border-2 border-background bg-muted text-[10px] font-semibold">
          +{extra}
        </span>
      )}
    </div>
  )
}

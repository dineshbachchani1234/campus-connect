import type { CSSProperties, ReactNode } from 'react'
import { BadgeCheckIcon, CalendarDaysIcon, ClockIcon, MapPinIcon, UsersIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const POINTS = [
  { icon: CalendarDaysIcon, text: "Plans only on the days you're on campus" },
  { icon: UsersIcon, text: 'Small groups for studying, lunch or the gym' },
  { icon: BadgeCheckIcon, text: 'Only verified Northeastern students' },
]

/** A sample plan, so the first screen already shows what the app is for. Decorative only. */
function SamplePlan() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-4 text-foreground shadow-xl ring-1 ring-black/5" aria-hidden>
      <div className="mb-2 flex gap-2">
        <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium">Study</span>
        <span className="rounded-full border px-2 py-0.5 text-xs font-medium">CS 5340</span>
      </div>
      <p className="font-semibold">
        Study group <span className="font-normal text-muted-foreground">at Snell Library</span>
      </p>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <ClockIcon className="size-4" /> Tue 2:00 PM
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPinIcon className="size-4" /> 1st floor, near the cafe
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="flex -space-x-2">
          {['SS', 'FA', 'A'].map((i) => (
            <span
              key={i}
              className="flex size-7 items-center justify-center rounded-full border-2 border-white bg-accent text-[10px] font-semibold text-accent-foreground"
            >
              {i}
            </span>
          ))}
        </div>
        <span className="text-sm">3 going</span>
      </div>
    </div>
  )
}

/** The left half on tablets and laptops: what the app is, in brand colors. Hidden on phones. */
function BrandPanel({ note }: { note?: string }) {
  return (
    <aside className="relative hidden flex-col justify-between gap-10 overflow-hidden bg-primary p-10 text-primary-foreground md:flex lg:p-14">
      {/* Soft shapes for depth, purely decorative */}
      <span className="absolute -top-24 -right-24 size-72 rounded-full bg-white/10" aria-hidden />
      <span className="absolute -bottom-32 -left-20 size-80 rounded-full bg-black/10" aria-hidden />

      <div className="relative flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-white/15">
          <UsersIcon className="size-5" aria-hidden />
        </span>
        <span className="text-lg font-semibold">Campus Connect</span>
      </div>

      <div className="relative space-y-8">
        <div className="space-y-3">
          <p className="max-w-md text-3xl leading-tight font-semibold lg:text-4xl">
            Find your people on the days you're on campus.
          </p>
          {note && <p className="max-w-md text-lg text-primary-foreground/85">{note}</p>}
        </div>
        <ul className="space-y-3">
          {POINTS.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/15">
                <Icon className="size-4" aria-hidden />
              </span>
              {text}
            </li>
          ))}
        </ul>
        {/* Labelled so nobody mistakes the sample card for a real plan they can open */}
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wide text-primary-foreground/75 uppercase">Example plan</p>
          <SamplePlan />
        </div>
      </div>

      <p className="relative text-sm text-primary-foreground/80">CS 5340 · Team 12, UX Trio</p>
    </aside>
  )
}

interface Props {
  children: ReactNode
  /** One line under the headline in the brand panel */
  note?: string
  /** Width of the form card on larger screens */
  width?: 'md' | 'lg'
}

/**
 * Layout for the screens before you are in the app (Welcome, Sign up, Log in, Setup).
 * Phones: the screen as is, full width. Tablets and laptops: the brand panel on the left and the
 * form in a card on the right, so the page uses the screen instead of showing a phone sized column.
 */
export function AuthLayout({ children, note, width = 'md' }: Props) {
  return (
    <div className="flex min-h-dvh flex-1 flex-col md:grid md:grid-cols-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <BrandPanel note={note} />
      <div className="flex flex-1 flex-col md:items-center md:justify-center md:bg-muted/40 md:px-8 md:py-12">
        <div
          className={cn(
            'flex w-full flex-1 flex-col md:flex-none md:overflow-hidden md:rounded-2xl md:border md:bg-card md:shadow-sm',
            width === 'md' ? 'md:max-w-md' : 'md:max-w-xl',
          )}
          // The card sets the width; headers and forms inside fill it
          style={{ '--content-max': 'none' } as CSSProperties}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

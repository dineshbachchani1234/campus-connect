import { useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import {
  BookOpenIcon,
  ClockIcon,
  CoffeeIcon,
  Dice5Icon,
  DumbbellIcon,
  GlobeIcon,
  LockIcon,
  UtensilsIcon,
  type LucideIcon,
} from 'lucide-react'
import { FieldLabelText, RequiredNote } from '@/components/FieldLabel'
import { FormField, fieldInputClass } from '@/components/FormField'
import { Screen } from '@/components/Screen'
import { ScreenHeader } from '@/components/ScreenHeader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useFormFields } from '@/hooks/useFormFields'
import { ACTIVITY_LABEL, DAY_NAME, formatTime, sortDays } from '@/lib/plans'
import { ACTIVITIES, DAYS, type Activity, type Day } from '@/lib/types'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/store/useAppStore'

const ACTIVITY_ICON: Record<Activity, LucideIcon> = {
  study: BookOpenIcon,
  food: UtensilsIcon,
  coffee: CoffeeIcon,
  fitness: DumbbellIcon,
  games: Dice5Icon,
}

/** The placeholder follows the activity, so the example always fits */
const TITLE_EXAMPLE: Record<Activity, string> = {
  study: 'Study group',
  food: 'Lunch',
  coffee: 'Coffee break',
  fitness: 'Gym session',
  games: 'Board games',
}

/** Campus spots people already use. Shown as chips under the field; tapping one fills it in. */
const CAMPUS_SPOTS = [
  'Snell Library',
  'Curry Student Center',
  'ISEC',
  'Marino Recreation Center',
  'Carter Field',
  'West Village H',
  'Richards Hall',
]

const SIZES = {
  small: { label: 'Small', hint: '3 to 5 people', maxSize: 5 },
  medium: { label: 'Medium', hint: '6 to 8 people', maxSize: 8 },
} as const
type Size = keyof typeof SIZES

const REASON_MAX = 120

/** Start times every 15 minutes from 7:00 AM to 9:00 PM, stored as "HH:MM" */
const START_TIMES = Array.from({ length: (21 - 7) * 4 + 1 }, (_, i) => {
  const minutes = 7 * 60 + i * 15
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
})

/** The time list in three labelled parts, so it is quicker to scan */
const TIME_GROUPS = [
  { label: 'Morning', times: START_TIMES.filter((t) => t < '12:00') },
  { label: 'Afternoon', times: START_TIMES.filter((t) => t >= '12:00' && t < '17:00') },
  { label: 'Evening', times: START_TIMES.filter((t) => t >= '17:00') },
]

/**
 * Same chip style as the Filter sheet and Profile, so a chosen chip looks the same everywhere.
 * focus:z-0 stops a focused chip from drawing over the sticky header when you scroll.
 */
const chip =
  'h-11 rounded-full border px-4 text-sm focus:z-0 focus-visible:z-0 data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground'

interface TimeSelectProps {
  value: string
  onChange: (value: string) => void
  triggerRef: (el: HTMLElement | null) => void
  /** Set by FormField: id, aria-invalid and aria-describedby */
  id?: string
  'aria-invalid'?: boolean
  'aria-describedby'?: string
}

/** Start time picker. FormField passes the id and error props on to the button that opens the list. */
function TimeSelect({ value, onChange, triggerRef, ...aria }: TimeSelectProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        {...aria}
        ref={triggerRef}
        className="h-11 w-full rounded-lg px-3 text-base aria-invalid:ring-0 aria-invalid:focus-visible:ring-3 data-placeholder:text-muted-foreground/65 data-[size=default]:h-11"
      >
        <span className="flex items-center gap-2">
          <ClockIcon className="size-4 text-muted-foreground" aria-hidden />
          <SelectValue placeholder="Pick a time" />
        </span>
      </SelectTrigger>
      <SelectContent position="popper" className="max-h-72 w-(--radix-select-trigger-width)">
        {TIME_GROUPS.map((g) => (
          <SelectGroup key={g.label}>
            <SelectLabel className="sticky top-0 z-10 bg-popover px-2 py-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {g.label}
            </SelectLabel>
            {g.times.map((t) => (
              <SelectItem key={t} value={t} className="min-h-11 text-base">
                {formatTime(t)}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  )
}

/** A labelled set of chips where you pick one, with an error under it like FormField */
function ChipField({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  children: ReactNode
}) {
  return (
    <fieldset className="grid gap-2" aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="mb-1.5 text-sm font-medium">
        <FieldLabelText required={required}>{label}</FieldLabelText>
      </legend>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  )
}

// T3 sheet 3: activity, what, place, day and time, why, who can join, size, Post plan. Owner: Furqan.
// Feedback 2: real labelled inputs, chips instead of typing where there are only a few choices
// (Apple HIG entering-data), and errors under each field.
// Feedback 4: Post plan shows it is working, then a toast and the Plan posted screen.
export function CreatePlan() {
  const user = useAppStore((s) => s.user)
  const createPlan = useAppStore((s) => s.createPlan)
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)

  const classes = user?.classes ?? []
  const campusDays = sortDays(user?.campusDays ?? [])

  const { values, setValue, field, focusRef, errorFor, validate } = useFormFields(
    {
      activity: '',
      title: '',
      place: '',
      placeDetail: '',
      // Sensible defaults (Apple HIG entering-data): your first campus day, your first class, a small group
      // Days are kept as "Mon,Wed" because the form helper stores strings
      days: campusDays[0] ?? '',
      startTime: '',
      reason: '',
      visibility: classes.length > 0 ? 'class' : 'anyone',
      classTag: classes[0] ?? '',
      size: 'small',
    },
    {
      activity: (v) => (v ? undefined : 'Pick what kind of plan this is.'),
      title: (v) => (v.trim() ? undefined : 'Give your plan a short name, like Study group.'),
      place: (v) => (v.trim() ? undefined : 'Add a campus spot, like Snell Library.'),
      placeDetail: () => undefined,
      days: (v) => (v ? undefined : 'Pick at least one day.'),
      startTime: (v) => (START_TIMES.includes(v) ? undefined : 'Pick a start time from the list.'),
      reason: (v) => (v.trim() ? undefined : 'Add one line on why, like Review for the midterm.'),
      visibility: () => undefined,
      classTag: () => undefined,
      size: () => undefined,
    },
  )

  const activity = values.activity as Activity | ''
  const forClass = values.visibility === 'class'
  const days = sortDays(values.days ? (values.days.split(',') as Day[]) : [])
  const setDays = (next: Day[]) => setValue('days', sortDays(next).join(','))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (busy || !validate()) return
    setBusy(true)
    // Short pause so the button shows it is working, like a real post would
    setTimeout(() => {
      // One plan per picked day, so each day has its own list of who is going
      const posted = days.map((day) =>
        createPlan({
          title: values.title.trim(),
          activity: activity as Activity,
          place: values.place.trim(),
          placeDetail: values.placeDetail.trim() || undefined,
          day,
          startTime: values.startTime,
          durationMin: 60,
          reason: values.reason.trim(),
          visibility: forClass ? 'class' : 'anyone',
          classTag: forClass ? values.classTag : undefined,
          maxSize: SIZES[values.size as Size].maxSize,
        }),
      )
      toast.success(posted.length > 1 ? `${posted.length} plans posted. You're going.` : "Plan posted. You're going.")
      const more = posted.length > 1 ? `?days=${days.join(',')}` : ''
      navigate(`/create/posted/${posted[0].id}${more}`, { replace: true })
    }, 700)
  }

  return (
    <>
      <ScreenHeader title="Create a plan" back="/home" />
      <Screen className="pb-8">
        <p className="text-muted-foreground">Start something small. Others on campus that day can join.</p>

        <form noValidate onSubmit={onSubmit} className="grid gap-6">
          <RequiredNote />

          <ChipField id="activity" label="Activity" required error={errorFor('activity')}>
            <ToggleGroup
              type="single"
              value={values.activity}
              onValueChange={(v) => v && setValue('activity', v)}
              className="flex-wrap justify-start"
              aria-invalid={errorFor('activity') ? true : undefined}
            >
              {ACTIVITIES.map((a, i) => {
                const Icon = ACTIVITY_ICON[a]
                return (
                  <ToggleGroupItem key={a} value={a} className={chip} ref={i === 0 ? focusRef('activity') : undefined}>
                    <Icon aria-hidden /> {ACTIVITY_LABEL[a]}
                  </ToggleGroupItem>
                )
              })}
            </ToggleGroup>
          </ChipField>

          <FormField label="What is the plan?" required error={errorFor('title')}>
            <Input
              {...field('title')}
              className={fieldInputClass}
              maxLength={40}
              autoCapitalize="sentences"
              placeholder={`e.g. ${activity ? TITLE_EXAMPLE[activity] : 'Study group'}`}
            />
          </FormField>

          <div className="grid gap-3">
            <div className="grid gap-4 md:grid-cols-2">
              <FormField label="Place on campus" required error={errorFor('place')}>
                <Input
                  {...field('place')}
                  className={fieldInputClass}
                  autoComplete="off"
                  placeholder="e.g. Snell Library"
                />
              </FormField>
              <FormField label="Where to find you" optional>
                <Input
                  {...field('placeDetail')}
                  className={fieldInputClass}
                  placeholder="e.g. 1st floor, near the cafe"
                />
              </FormField>
            </div>
            {/* Plain text field with suggestions as chips, so you can type any public spot */}
            <div className="grid gap-2">
              <p className="text-sm text-muted-foreground">Popular spots</p>
              <div className="flex flex-wrap gap-2">
                {CAMPUS_SPOTS.map((s) => (
                  <Button
                    key={s}
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-pressed={values.place === s}
                    className={cn(
                      'h-9 rounded-full font-normal',
                      values.place === s && 'border-primary bg-primary/10 text-primary hover:bg-primary/15',
                    )}
                    onClick={() => setValue('place', s)}
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <ChipField id="days" label="Days" required error={errorFor('days')}>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <p className="text-sm text-muted-foreground">
                Pick one or more. We post one plan for each day.
                {campusDays.length > 0 && ' A dot marks your campus days.'}
              </p>
              <div className="flex gap-3">
                {campusDays.length > 0 && (
                  <Button type="button" variant="link" className="h-9 px-0" onClick={() => setDays(campusDays)}>
                    My campus days
                  </Button>
                )}
                <Button
                  type="button"
                  variant="link"
                  className="h-9 px-0"
                  onClick={() => setDays(days.length === DAYS.length ? [] : [...DAYS])}
                >
                  {days.length === DAYS.length ? 'Clear all' : 'Select all'}
                </Button>
              </div>
            </div>
            <ToggleGroup
              type="multiple"
              value={days}
              onValueChange={(v) => setDays(v as Day[])}
              className="flex-wrap justify-start"
              aria-label="Days"
            >
              {DAYS.map((d, i) => (
                <ToggleGroupItem
                  key={d}
                  value={d}
                  className={cn(chip, 'relative min-w-16')}
                  aria-label={campusDays.includes(d) ? `${DAY_NAME[d]}, one of your campus days` : DAY_NAME[d]}
                  ref={i === 0 ? focusRef('days') : undefined}
                >
                  {d}
                  {campusDays.includes(d) && (
                    <span className="absolute top-1.5 right-2.5 size-1.5 rounded-full bg-current" aria-hidden />
                  )}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </ChipField>

          <div className="grid gap-6 md:grid-cols-2 md:gap-4">
            {/* A list instead of typing, so the time is always complete (no missing AM or PM) */}
            <FormField label="Start time" required hint="Plans last about an hour." error={errorFor('startTime')}>
              <TimeSelect
                value={values.startTime}
                onChange={(v) => setValue('startTime', v)}
                triggerRef={focusRef('startTime')}
              />
            </FormField>

            <ChipField id="size" label="Group size">
              <ToggleGroup
                type="single"
                value={values.size}
                onValueChange={(v) => v && setValue('size', v)}
                className="flex-wrap justify-start"
              >
                {(Object.keys(SIZES) as Size[]).map((s) => (
                  <ToggleGroupItem
                    key={s}
                    value={s}
                    className={chip}
                    aria-label={`${SIZES[s].label}, ${SIZES[s].hint}`}
                  >
                    {SIZES[s].label} <span className="font-normal">· {SIZES[s].hint}</span>
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </ChipField>
          </div>

          <FormField
            label="Why meet?"
            required
            hint={`${values.reason.length} of ${REASON_MAX} characters`}
            error={errorFor('reason')}
          >
            <Textarea
              {...field('reason')}
              className="min-h-20 aria-invalid:ring-0 aria-invalid:focus-visible:ring-3 md:text-base"
              maxLength={REASON_MAX}
              placeholder="e.g. Review for the midterm together"
            />
          </FormField>

          <fieldset className="grid gap-2">
            <legend className="mb-1.5 text-sm font-medium">Who can join</legend>
            <RadioGroup value={values.visibility} onValueChange={(v) => setValue('visibility', v)} className="gap-2">
              {[
                {
                  value: 'class',
                  icon: LockIcon,
                  label: 'My class',
                  hint:
                    classes.length > 0
                      ? 'Only students in the class you pick'
                      : 'Add your classes in Profile to post to a class',
                  disabled: classes.length === 0,
                },
                { value: 'anyone', icon: GlobeIcon, label: 'Anyone at NU', hint: 'All verified Northeastern students' },
              ].map((o) => (
                <Label
                  key={o.value}
                  htmlFor={`visibility-${o.value}`}
                  className={cn(
                    'flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 font-normal transition-colors',
                    'hover:border-primary/40',
                    values.visibility === o.value && 'border-primary bg-primary/5',
                    o.disabled && 'cursor-not-allowed opacity-60 hover:border-border',
                  )}
                >
                  <RadioGroupItem id={`visibility-${o.value}`} value={o.value} disabled={o.disabled} />
                  <o.icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                  <span className="space-y-0.5">
                    <span className="block font-medium">{o.label}</span>
                    <span className="block text-sm text-muted-foreground">{o.hint}</span>
                  </span>
                </Label>
              ))}
            </RadioGroup>

            {forClass && classes.length > 1 && (
              <div className="grid gap-2 pt-1 pl-1">
                <p className="text-sm text-muted-foreground">Which class?</p>
                <ToggleGroup
                  type="single"
                  value={values.classTag}
                  onValueChange={(v) => v && setValue('classTag', v)}
                  className="flex-wrap justify-start"
                  aria-label="Which class"
                >
                  {classes.map((c) => (
                    <ToggleGroupItem key={c} value={c} className={chip}>
                      {c}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>
            )}
          </fieldset>

          <div className="flex flex-col gap-2 pt-2 md:items-center">
            <Button
              type="submit"
              size="xl"
              className="md:w-72"
              loading={busy}
              // Keep focus in the field on press, so an error appearing on blur cannot push the button away mid-click
              onMouseDown={(e) => e.preventDefault()}
            >
              {busy ? 'Posting your plan' : days.length > 1 ? `Post ${days.length} plans` : 'Post plan'}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              You'll be going, and others can join right away.
            </p>
          </div>
        </form>
      </Screen>
    </>
  )
}

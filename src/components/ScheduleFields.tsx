import { FieldLabelText } from '@/components/FieldLabel'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { DAY_NAME, TIME_WINDOW_LABEL } from '@/lib/plans'
import { DAYS, TIME_WINDOWS, type Day, type TimeWindow } from '@/lib/types'

/** Same chip style as Create a plan and the Filter sheet, so a chosen chip looks the same everywhere */
export const chipClass =
  'h-11 rounded-full border px-4 text-sm focus:z-0 focus-visible:z-0 data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground'

interface Props {
  days: Day[]
  times: TimeWindow[]
  onDaysChange: (days: Day[]) => void
  onTimesChange: (times: TimeWindow[]) => void
  daysError?: string
  timesError?: string
  /** Show the required asterisk on Days and Times */
  required?: boolean
}

/** Campus days and times of day as chips. Used by Setup (after sign up) and Profile. */
export function ScheduleFields({ days, times, onDaysChange, onTimesChange, daysError, timesError, required }: Props) {
  return (
    <>
      <fieldset className="grid gap-2" aria-describedby={daysError ? 'days-error' : undefined}>
        <legend className="mb-1 text-sm font-medium">
          <FieldLabelText required={required}>Days</FieldLabelText>
        </legend>
        <ToggleGroup
          type="multiple"
          value={days}
          onValueChange={(v) => onDaysChange(DAYS.filter((d) => v.includes(d)))}
          className="flex-wrap justify-start"
        >
          {DAYS.map((d) => (
            <ToggleGroupItem key={d} value={d} className={chipClass} aria-label={DAY_NAME[d]}>
              {d}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        {daysError && (
          <p id="days-error" className="text-sm text-destructive" role="alert">
            {daysError}
          </p>
        )}
      </fieldset>
      <fieldset className="grid gap-2" aria-describedby={timesError ? 'times-error' : undefined}>
        <legend className="mb-1 text-sm font-medium">
          <FieldLabelText required={required}>Times</FieldLabelText>
        </legend>
        <ToggleGroup
          type="multiple"
          value={times}
          onValueChange={(v) => onTimesChange(TIME_WINDOWS.filter((t) => v.includes(t)))}
          className="flex-wrap justify-start"
        >
          {TIME_WINDOWS.map((t) => (
            <ToggleGroupItem key={t} value={t} className={chipClass}>
              {TIME_WINDOW_LABEL[t]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        {timesError && (
          <p id="times-error" className="text-sm text-destructive" role="alert">
            {timesError}
          </p>
        )}
      </fieldset>
    </>
  )
}

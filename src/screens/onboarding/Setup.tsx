import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { AuthLayout } from '@/components/AuthLayout'
import { ClassListEditor } from '@/components/ClassListEditor'
import { FieldLabelText, RequiredNote } from '@/components/FieldLabel'
import { Screen } from '@/components/Screen'
import { ScreenHeader } from '@/components/ScreenHeader'
import { ScheduleFields } from '@/components/ScheduleFields'
import { Button } from '@/components/ui/button'
import type { Day, TimeWindow } from '@/lib/types'
import { useAppStore } from '@/store/useAppStore'

// Right after sign up: ask when you are on campus instead of guessing, so the first Home feed
// already fits your schedule (design principle 1). Classes are optional and only drive
// "shares your class" on plans.
export function Setup() {
  const user = useAppStore((s) => s.user)
  const updateProfile = useAppStore((s) => s.updateProfile)
  const navigate = useNavigate()
  const [days, setDays] = useState<Day[]>([])
  const [times, setTimes] = useState<TimeWindow[]>([])
  const [classes, setClasses] = useState<string[]>(user?.classes ?? [])
  const [submitted, setSubmitted] = useState(false)

  if (!user) return null

  const daysError = submitted && days.length === 0 ? 'Pick at least one day you are on campus.' : undefined
  const timesError = submitted && times.length === 0 ? 'Pick at least one time of day.' : undefined

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (days.length === 0 || times.length === 0) return
    updateProfile({ campusDays: days, timeWindows: times, classes })
    toast.success(`Welcome, ${user.name.split(' ')[0]}!`, {
      description: `Here are plans on ${days.join(', ')}. You can change this in Profile.`,
    })
    navigate('/home', { replace: true })
  }

  return (
    <AuthLayout width="lg" note="Last step. We use your days to show plans that fit your schedule.">
      <ScreenHeader title="When are you on campus?" />
      <Screen className="gap-6 pb-8">
        <p className="text-muted-foreground">
          We only show plans on the days and times you pick. You can change this any time in Profile.
        </p>

        <form noValidate onSubmit={onSubmit} className="grid gap-6">
          <RequiredNote />
          <section className="grid gap-4" aria-label="Campus days and times">
            <ScheduleFields
              days={days}
              times={times}
              onDaysChange={setDays}
              onTimesChange={setTimes}
              daysError={daysError}
              timesError={timesError}
              required
            />
          </section>

          <section className="grid gap-2" aria-labelledby="setup-classes">
            <h2 id="setup-classes" className="text-sm font-medium">
              <FieldLabelText optional>Your classes</FieldLabelText>
            </h2>
            <p className="text-sm text-muted-foreground">We use these to show who shares a class with you.</p>
            <ClassListEditor
              classes={classes}
              onAdd={(c) => setClasses((cs) => [...cs, c])}
              onRemove={(c) => setClasses((cs) => cs.filter((x) => x !== c))}
            />
          </section>

          <Button type="submit" size="xl">
            Show my plans
          </Button>
        </form>
      </Screen>
    </AuthLayout>
  )
}

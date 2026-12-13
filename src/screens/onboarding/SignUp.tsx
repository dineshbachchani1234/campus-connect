import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { AuthLayout } from '@/components/AuthLayout'
import { RequiredNote } from '@/components/FieldLabel'
import { FormField, fieldInputClass } from '@/components/FormField'
import { PasswordInput } from '@/components/PasswordInput'
import { Screen } from '@/components/Screen'
import { ScreenHeader } from '@/components/ScreenHeader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useFormFields } from '@/hooks/useFormFields'
import { MIN_PASSWORD_LENGTH, checkEmail, checkName, checkPassword, normalizeEmail } from '@/lib/validation'
import { useAppStore } from '@/store/useAppStore'

// T3 sheet 1: name, NU email, password, Create account. Owner: Furqan.
// Feedback 2: real labelled inputs, a placeholder that shows the format, focus rings and errors under each field.
export function SignUp() {
  const user = useAppStore((s) => s.user)
  const signUp = useAppStore((s) => s.signUp)
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const { values, field, errorFor, validate } = useFormFields(
    { name: '', email: '', password: '' },
    { name: checkName, email: checkEmail, password: checkPassword },
  )

  if (user && !busy) return <Navigate to="/home" replace />

  const passwordLongEnough = values.password.length >= MIN_PASSWORD_LENGTH

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (busy || !validate()) return
    setBusy(true)
    // Short pause so the button shows it is working, like a real sign up would
    setTimeout(() => {
      const name = values.name.trim()
      signUp(name, normalizeEmail(values.email))
      // Next: ask when they are on campus, so the first feed is not a guess
      navigate('/setup', { replace: true })
    }, 700)
  }

  return (
    <AuthLayout note="Takes a minute. Next, you pick the days you're on campus.">
      <ScreenHeader title="Create your account" back="/" />
      <Screen className="gap-6 pb-8">
        <p className="text-muted-foreground">
          Join small plans with other Northeastern students on the days you're on campus.
        </p>

        <form noValidate onSubmit={onSubmit} className="grid gap-5">
          <RequiredNote />
          <FormField label="Name" required error={errorFor('name')}>
            <Input
              {...field('name')}
              className={fieldInputClass}
              autoComplete="name"
              autoCapitalize="words"
              placeholder="e.g. Dinesh Bachchani"
            />
          </FormField>

          <FormField
            label="Northeastern email"
            required
            hint="Use your Northeastern email so everyone here is a verified student."
            error={errorFor('email')}
          >
            <Input
              {...field('email')}
              className={fieldInputClass}
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="e.g. name@northeastern.edu"
            />
          </FormField>

          {/* The hint updates as you type, so you know the password works before you leave the field */}
          <FormField
            label="Password"
            required
            hint={
              passwordLongEnough
                ? `${MIN_PASSWORD_LENGTH} or more characters. Looks good.`
                : `At least ${MIN_PASSWORD_LENGTH} characters.`
            }
            error={errorFor('password')}
          >
            <PasswordInput {...field('password')} className={fieldInputClass} autoComplete="new-password" />
          </FormField>

          <div className="space-y-2 pt-1">
            <Button
              type="submit"
              // Keep focus in the field on press, so an error appearing on blur cannot push the button away mid-click
              onMouseDown={(e) => e.preventDefault()}
              size="xl"
              loading={busy}
            >
              {busy ? 'Creating your account' : 'Create account'}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              We only use your email to check that you are a Northeastern student.
            </p>
          </div>
        </form>

        <p className="mt-auto text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link
            to="/login"
            className="inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Log in
          </Link>
        </p>
      </Screen>
    </AuthLayout>
  )
}

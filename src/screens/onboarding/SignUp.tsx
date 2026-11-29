import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { FormField } from '@/components/FormField'
import { PasswordInput } from '@/components/PasswordInput'
import { Screen } from '@/components/Screen'
import { ScreenHeader } from '@/components/ScreenHeader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useFormFields } from '@/hooks/useFormFields'
import { MIN_PASSWORD_LENGTH, checkEmail, checkName, checkPassword, normalizeEmail } from '@/lib/validation'
import { useAppStore } from '@/store/useAppStore'

/**
 * 44px tall, and 16px text on every width so iPhone Safari does not zoom in.
 * A field with an error gets a red border, and the ring only while focused, so you can still see which field has focus.
 */
const INPUT = 'h-11 md:text-base aria-invalid:ring-0 aria-invalid:focus-visible:ring-3'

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
      toast.success(`Welcome, ${name.split(' ')[0]}!`, { description: 'Here are plans on the days you are on campus.' })
      navigate('/home', { replace: true })
    }, 700)
  }

  return (
    <>
      <ScreenHeader title="Create your account" back="/" />
      <Screen className="gap-6 pb-8">
        <p className="text-muted-foreground">
          Join small plans with other Northeastern students on the days you're on campus.
        </p>

        <form noValidate onSubmit={onSubmit} className="grid gap-5">
          <FormField label="Name" error={errorFor('name')}>
            <Input
              {...field('name')}
              className={INPUT}
              autoComplete="name"
              autoCapitalize="words"
              placeholder="Maya Chen"
            />
          </FormField>

          <FormField
            label="Northeastern email"
            hint="Use your Northeastern email so everyone here is a verified student."
            error={errorFor('email')}
          >
            <Input
              {...field('email')}
              className={INPUT}
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="name@northeastern.edu"
            />
          </FormField>

          {/* The hint updates as you type, so you know the password works before you leave the field */}
          <FormField
            label="Password"
            hint={
              passwordLongEnough
                ? `${MIN_PASSWORD_LENGTH} or more characters. Looks good.`
                : `At least ${MIN_PASSWORD_LENGTH} characters.`
            }
            error={errorFor('password')}
          >
            <PasswordInput {...field('password')} className={INPUT} autoComplete="new-password" />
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
    </>
  )
}

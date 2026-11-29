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
import { checkEmail, normalizeEmail } from '@/lib/validation'
import { useAppStore } from '@/store/useAppStore'

/**
 * 44px tall, and 16px text on every width so iPhone Safari does not zoom in.
 * A field with an error gets a red border, and the ring only while focused, so you can still see which field has focus.
 */
const INPUT = 'h-11 md:text-base aria-invalid:ring-0 aria-invalid:focus-visible:ring-3'

/** Log in only checks the email. Any password works in this prototype, so it never shows an error. */
const noCheck = () => undefined

// T3 sheet 1: Welcome back, email, password, Log in. Owner: Furqan.
// Feedback 2: real labelled inputs, focus rings and errors under each field.
export function LogIn() {
  const user = useAppStore((s) => s.user)
  const logIn = useAppStore((s) => s.logIn)
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const { values, field, errorFor, validate } = useFormFields(
    { email: '', password: '' },
    { email: checkEmail, password: noCheck },
  )

  if (user && !busy) return <Navigate to="/home" replace />

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (busy || !validate()) return
    setBusy(true)
    setTimeout(() => {
      logIn(normalizeEmail(values.email))
      const firstName = useAppStore.getState().user?.name.split(' ')[0]
      toast.success(firstName ? `Welcome back, ${firstName}!` : 'Welcome back!')
      navigate('/home', { replace: true })
    }, 700)
  }

  return (
    <>
      <ScreenHeader title="Welcome back" back="/" />
      <Screen className="gap-6 pb-8">
        <p className="text-muted-foreground">Log in with your Northeastern email.</p>

        <form noValidate onSubmit={onSubmit} className="grid gap-5">
          <FormField label="Northeastern email" error={errorFor('email')}>
            <Input
              {...field('email')}
              className={INPUT}
              type="email"
              inputMode="email"
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="name@northeastern.edu"
            />
          </FormField>

          <FormField label="Password" error={errorFor('password')}>
            <PasswordInput {...field('password')} className={INPUT} autoComplete="current-password" />
          </FormField>

          <Button
            type="submit"
            // Keep focus in the field on press, so an error appearing on blur cannot push the button away mid-click
            onMouseDown={(e) => e.preventDefault()}
            size="xl"
            loading={busy}
            className="mt-1"
          >
            {busy ? 'Logging in' : 'Log in'}
          </Button>
        </form>

        <p className="mt-auto text-center text-sm text-muted-foreground">
          New here?{' '}
          <Link
            to="/signup"
            className="inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Create an account
          </Link>
        </p>
      </Screen>
    </>
  )
}

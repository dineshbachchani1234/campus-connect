import { useRef, useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { AuthLayout } from '@/components/AuthLayout'
import { RequiredNote } from '@/components/FieldLabel'
import { FormField, fieldInputClass } from '@/components/FormField'
import { PasswordInput } from '@/components/PasswordInput'
import { Screen } from '@/components/Screen'
import { ScreenHeader } from '@/components/ScreenHeader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { normalizeEmail } from '@/lib/validation'
import { useAppStore } from '@/store/useAppStore'

// T3 sheet 1: Welcome back, email, password, Log in. Owner: Furqan.
// Feedback 2: real labelled inputs and focus rings.
// Empty fields get a short message under the field. With a real backend, a wrong email or
// password would get one message after Log in ("Email or password is incorrect").
export function LogIn() {
  const user = useAppStore((s) => s.user)
  const logIn = useAppStore((s) => s.logIn)
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  if (user && !busy) return <Navigate to="/home" replace />

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (busy) return
    const next = {
      email: email.trim() ? undefined : 'Enter your Northeastern email.',
      password: password ? undefined : 'Enter your password.',
    }
    setErrors(next)
    // Put the cursor in the first empty field instead of going on
    if (next.email) return emailRef.current?.focus()
    if (next.password) return passwordRef.current?.focus()
    setBusy(true)
    setTimeout(() => {
      logIn(normalizeEmail(email))
      const firstName = useAppStore.getState().user?.name.split(' ')[0]
      toast.success(firstName ? `Welcome back, ${firstName}!` : 'Welcome back!')
      navigate('/home', { replace: true })
    }, 700)
  }

  return (
    <AuthLayout note="Good to see you again. Your plans and groups are waiting.">
      <ScreenHeader title="Welcome back" back="/" />
      <Screen className="gap-6 pb-8">
        <p className="text-muted-foreground">Log in with your Northeastern email.</p>

        <form noValidate onSubmit={onSubmit} className="grid gap-5">
          <RequiredNote />
          <FormField label="Northeastern email" required error={errors.email}>
            <Input
              ref={emailRef}
              name="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setErrors((er) => ({ ...er, email: undefined }))
              }}
              className={fieldInputClass}
              type="email"
              inputMode="email"
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="e.g. name@northeastern.edu"
            />
          </FormField>

          <FormField label="Password" required error={errors.password}>
            <PasswordInput
              ref={passwordRef}
              name="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setErrors((er) => ({ ...er, password: undefined }))
              }}
              className={fieldInputClass}
              autoComplete="current-password"
            />
          </FormField>

          <Button type="submit" size="xl" loading={busy} className="mt-1">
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
    </AuthLayout>
  )
}

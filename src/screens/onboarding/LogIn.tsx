import { useRef, useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { FormField } from '@/components/FormField'
import { PasswordInput } from '@/components/PasswordInput'
import { Screen } from '@/components/Screen'
import { ScreenHeader } from '@/components/ScreenHeader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { normalizeEmail } from '@/lib/validation'
import { useAppStore } from '@/store/useAppStore'

/** 44px tall, and 16px text on every width so iPhone Safari does not zoom in */
const INPUT = 'h-11 md:text-base'

// T3 sheet 1: Welcome back, email, password, Log in. Owner: Furqan.
// Feedback 2: real labelled inputs and focus rings.
// No field errors here: someone logging in knows their email. With a real backend, a wrong
// email or password would get one message after Log in ("Email or password is incorrect").
export function LogIn() {
  const user = useAppStore((s) => s.user)
  const logIn = useAppStore((s) => s.logIn)
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const emailRef = useRef<HTMLInputElement>(null)

  if (user && !busy) return <Navigate to="/home" replace />

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (busy) return
    // Nothing to log in with yet: put the cursor in the email field instead of going on
    if (!email.trim()) {
      emailRef.current?.focus()
      return
    }
    setBusy(true)
    setTimeout(() => {
      logIn(normalizeEmail(email))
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
          <FormField label="Northeastern email">
            <Input
              ref={emailRef}
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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

          <FormField label="Password">
            <PasswordInput
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={INPUT}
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
    </>
  )
}

import { useRef, useState, type ChangeEvent } from 'react'

type Check = (value: string) => string | undefined

/**
 * Small form helper for Sign up and Log in.
 * An error shows once you leave a field you typed in, or when you submit.
 * After that it updates as you type, so it goes away as soon as the value is fixed.
 * Empty fields only complain on submit, so tabbing through the form stays quiet.
 */
export function useFormFields<K extends string>(initial: Record<K, string>, checks: Record<K, Check>) {
  const keys = Object.keys(initial) as K[]
  const [values, setValues] = useState(initial)
  const [touched, setTouched] = useState<Partial<Record<K, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const inputs = useRef<Partial<Record<K, HTMLInputElement | null>>>({})

  const errors = Object.fromEntries(keys.map((k) => [k, checks[k](values[k])])) as Record<K, string | undefined>

  /** Props for one input: value, change, blur, and a ref so submit can focus it */
  const field = (k: K) => ({
    name: k,
    value: values[k],
    onChange: (e: ChangeEvent<HTMLInputElement>) => setValues((v) => ({ ...v, [k]: e.target.value })),
    onBlur: () => values[k] !== '' && setTouched((t) => ({ ...t, [k]: true })),
    ref: (el: HTMLInputElement | null) => {
      inputs.current[k] = el
    },
  })

  const errorFor = (k: K) => (touched[k] || submitted ? errors[k] : undefined)

  /** Shows every error and moves focus to the first field that needs fixing. True when all fields are fine. */
  const validate = () => {
    setSubmitted(true)
    const first = keys.find((k) => errors[k])
    if (first) inputs.current[first]?.focus()
    return !first
  }

  return { values, field, errorFor, validate }
}

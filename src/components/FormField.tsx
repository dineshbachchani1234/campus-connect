import { useId, type ReactElement, type ReactNode } from 'react'
import { cloneElement } from 'react'
import { FieldLabelText } from '@/components/FieldLabel'
import { Label } from '@/components/ui/label'

/**
 * Classes for an Input inside a FormField: 44px tall, and 16px text on every width so
 * iPhone Safari does not zoom in. A field with an error gets a red border, and the ring
 * only while focused, so you can still see which field has focus.
 */
export const fieldInputClass = 'h-11 md:text-base aria-invalid:ring-0 aria-invalid:focus-visible:ring-3'

interface Props {
  label: string
  hint?: string
  error?: string
  /** Adds a red asterisk to the label and aria-required to the input */
  required?: boolean
  /** Adds "(optional)" to the label */
  optional?: boolean
  /** Shown between the label and the input, e.g. quick picks */
  before?: ReactNode
  /** One input element, e.g. <Input /> or <Textarea /> */
  children: ReactElement<Record<string, unknown>>
}

/**
 * Label + input + hint/error, wired for accessibility.
 * Feedback #2: paper had no text entry affordance. Real inputs with visible
 * focus rings and inline errors fix that.
 */
export function FormField({ label, hint, error, required, optional, before, children }: Props) {
  const id = useId()
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>
        <FieldLabelText required={required} optional={optional}>
          {label}
        </FieldLabelText>
      </Label>
      {before}
      {cloneElement(children, {
        id,
        'aria-invalid': error ? true : undefined,
        'aria-required': required ? true : undefined,
        'aria-describedby': describedBy,
      })}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-sm text-muted-foreground">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

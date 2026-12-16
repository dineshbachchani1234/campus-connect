import type { ReactNode } from 'react'

/**
 * The text of a field label, with a red asterisk for required fields and a quiet "(optional)" for the rest.
 * The asterisk is hidden from screen readers; the input itself carries aria-required instead.
 */
export function FieldLabelText({
  children,
  required,
  optional,
}: {
  children: ReactNode
  required?: boolean
  optional?: boolean
}) {
  // One span, so a flex label does not put a gap before the asterisk
  return (
    <span>
      {children}
      {required && (
        <span className="text-destructive" aria-hidden>
          {' '}
          *
        </span>
      )}
      {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
    </span>
  )
}

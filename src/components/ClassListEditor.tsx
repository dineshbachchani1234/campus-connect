import { useState } from 'react'
import { PlusIcon, XIcon } from 'lucide-react'
import { FormField } from '@/components/FormField'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

/** Course codes like "CS 5340", "cs5340" or "INFO 6150" */
const normalizeClass = (raw: string) => {
  const m = raw
    .trim()
    .toUpperCase()
    .match(/^([A-Z]{2,4})\s*-?\s*(\d{4})$/)
  return m ? `${m[1]} ${m[2]}` : null
}

interface Props {
  classes: string[]
  onAdd: (code: string) => void
  onRemove: (code: string) => void
}

/** Your classes as removable chips, plus a field to add one. Used by Setup and Profile. */
export function ClassListEditor({ classes, onAdd, onRemove }: Props) {
  const [input, setInput] = useState('')
  const [error, setError] = useState<string>()

  const add = () => {
    const code = normalizeClass(input)
    if (!code) {
      setError('Use a course code like CS 5340.')
      return
    }
    if (classes.includes(code)) {
      setError(`${code} is already on your list.`)
      return
    }
    onAdd(code)
    setInput('')
    setError(undefined)
  }

  return (
    <div className="grid gap-3">
      {classes.length > 0 ? (
        <ul className="flex flex-wrap gap-2" aria-label="Your classes">
          {classes.map((c) => (
            <li
              key={c}
              className="inline-flex h-9 items-center gap-1 rounded-full border bg-secondary pr-1 pl-3 text-sm"
            >
              {c}
              <Button variant="ghost" size="icon-sm" aria-label={`Remove ${c}`} onClick={() => onRemove(c)}>
                <XIcon />
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">No classes yet.</p>
      )}
      {/* A div, not a form, so it also works inside another form */}
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <FormField label="Add a class" error={error}>
            <Input
              className="h-11 md:text-base"
              placeholder="e.g. CS 5340"
              value={input}
              autoCapitalize="characters"
              onChange={(e) => {
                setInput(e.target.value)
                setError(undefined)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  add()
                }
              }}
            />
          </FormField>
        </div>
        <Button type="button" variant="outline" className="mt-6.5 h-11" disabled={!input.trim()} onClick={add}>
          <PlusIcon aria-hidden /> Add
        </Button>
      </div>
    </div>
  )
}

'use client'

import { CheckIcon } from 'lucide-react'
import { INTERESTS } from '@/lib/constants'
import { cn } from '@/lib/utils'

type InterestPickerProps = {
  value: string[]
  onChange: (value: string[]) => void
  labelledBy?: string
}

export function InterestPicker({ value, onChange, labelledBy }: InterestPickerProps) {
  function toggle(interest: string) {
    onChange(value.includes(interest) ? value.filter((v) => v !== interest) : [...value, interest])
  }

  return (
    <div role="group" aria-labelledby={labelledBy} className="flex flex-wrap gap-2">
      {INTERESTS.map((interest) => {
        const selected = value.includes(interest)
        return (
          <button
            key={interest}
            type="button"
            aria-pressed={selected}
            onClick={() => toggle(interest)}
            className={cn(
              'inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              selected
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:border-primary/50',
            )}
          >
            {selected && <CheckIcon className="size-3.5" aria-hidden="true" />}
            {interest}
          </button>
        )
      })}
    </div>
  )
}

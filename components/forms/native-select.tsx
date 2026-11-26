import { ChevronDownIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type NativeSelectProps = React.ComponentProps<'select'> & {
  options: readonly string[]
  placeholder?: string
}

export function NativeSelect({ options, placeholder, className, ...props }: NativeSelectProps) {
  return (
    <div className="relative">
      <select
        {...props}
        className={cn(
          'h-9 w-full appearance-none rounded-lg border border-input bg-transparent px-2.5 pr-9 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30',
          className,
        )}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option} value={option} className="bg-popover text-popover-foreground">
            {option}
          </option>
        ))}
      </select>
      <ChevronDownIcon
        className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
    </div>
  )
}

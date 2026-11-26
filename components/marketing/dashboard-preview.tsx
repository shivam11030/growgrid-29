import { BookOpenIcon, CalendarDaysIcon, FlameIcon, TrophyIcon } from 'lucide-react'

const BARS = [28, 46, 22, 64, 40, 78, 56]
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export function DashboardPreview() {
  return (
    <div
      className="rounded-2xl border border-border bg-card p-3 shadow-xl shadow-primary/5 sm:p-4"
      role="img"
      aria-label="Illustration of the GrowGrid dashboard showing learning progress, a streak counter and upcoming opportunities"
    >
      <div className="flex items-center gap-1.5 px-1 pb-3" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        <span className="size-2.5 rounded-full bg-muted-foreground/30" />
      </div>
      <div className="grid gap-3 md:grid-cols-3" aria-hidden="true">
        <div className="flex flex-col gap-3 md:col-span-2">
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: BookOpenIcon, label: 'Courses', value: '3' },
              { icon: FlameIcon, label: 'Day streak', value: '6' },
              { icon: TrophyIcon, label: 'Hours learned', value: '14.5' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-xl bg-muted/70 p-3 text-left">
                <Icon className="size-4 text-primary" />
                <p className="mt-2 font-display text-2xl font-bold">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-muted/70 p-4 text-left">
            <p className="text-sm font-semibold">This week</p>
            <div className="mt-4 flex h-28 items-end gap-2">
              {BARS.map((height, index) => (
                <div key={index} className="flex flex-1 flex-col items-center gap-1.5">
                  <div
                    className="w-full rounded-md bg-primary/80"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-[10px] text-muted-foreground">{DAYS[index]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 text-left">
          <div className="rounded-xl bg-muted/70 p-4">
            <p className="text-sm font-semibold">Continue learning</p>
            <p className="mt-2 text-xs text-muted-foreground">Python for Beginners</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
              <div className="h-full w-2/3 rounded-full bg-primary" />
            </div>
          </div>
          <div className="flex-1 rounded-xl bg-muted/70 p-4">
            <p className="flex items-center gap-1.5 text-sm font-semibold">
              <CalendarDaysIcon className="size-4 text-primary" />
              Closing soon
            </p>
            <ul className="mt-3 flex flex-col gap-2.5 text-xs">
              {['National scholarship', 'Campus hackathon', 'Summer internship'].map(
                (item, index) => (
                  <li key={item} className="flex items-center justify-between gap-2">
                    <span className="truncate">{item}</span>
                    <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 font-medium text-accent-foreground">
                      {index + 3}d
                    </span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

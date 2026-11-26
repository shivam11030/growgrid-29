'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

const config = {
  hours: { label: 'Hours learned', color: 'var(--chart-1)' },
} satisfies ChartConfig

export function WeeklyChart({ data }: { data: { day: string; hours: number }[] }) {
  const total = data.reduce((sum, d) => sum + d.hours, 0)

  if (total === 0) {
    return (
      <div className="flex h-56 flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-center">
        <p className="text-sm font-medium">No learning logged this week</p>
        <p className="text-sm text-muted-foreground">Complete a lesson and it will show up here.</p>
      </div>
    )
  }

  return (
    <ChartContainer config={config} className="h-56 w-full">
      <BarChart data={data} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis width={28} tickLine={false} axisLine={false} allowDecimals />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="hours" fill="var(--color-hours)" radius={6} />
      </BarChart>
    </ChartContainer>
  )
}

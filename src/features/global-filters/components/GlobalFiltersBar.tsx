'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Label } from '@/components/ui/label'
import { DateTimeRangePicker, type DateTimeRange } from './DateTimeRangePicker'

const DEFAULT_WINDOW_MS = 30 * 24 * 60 * 60 * 1000

function rangeFromParams(params: URLSearchParams): DateTimeRange {
  const fromParam = params.get('from')
  const toParam = params.get('to')
  const to = toParam && !Number.isNaN(Date.parse(toParam)) ? new Date(toParam) : new Date()
  const from =
    fromParam && !Number.isNaN(Date.parse(fromParam))
      ? new Date(fromParam)
      : new Date(to.getTime() - DEFAULT_WINDOW_MS)
  return { from, to }
}

export function GlobalFiltersBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const range = rangeFromParams(new URLSearchParams(searchParams.toString()))

  function handleChange(next: DateTimeRange) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('from', next.from.toISOString())
    params.set('to', next.to.toISOString())
    // Update the URL — the Server Component re-renders and refetches each chart.
    router.replace(`?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="flex flex-wrap items-end gap-4">
      <div className="grid gap-1.5">
        <Label className="text-xs">Date range</Label>
        <DateTimeRangePicker value={range} onChange={handleChange} />
      </div>
    </div>
  )
}

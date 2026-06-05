import { Suspense } from 'react'
import { GlobalFiltersBar, parseRange, type RawSearchParams } from '@/features/global-filters'
import { ChartSkeleton } from '@/components/chart-skeleton'
import { UniqueContactsView } from '@/features/unique-contacts'
import { CostByBusinessView } from '@/features/cost-by-business'
import { AvgCostPerContactView } from '@/features/avg-cost-per-contact'
import { AvgTraceCostView } from '@/features/avg-trace-cost'
import { AvgTracesPerSessionView } from '@/features/avg-traces-per-session'
import { TopConsumptionContactsView } from '@/features/top-consumption-contacts'
import { ErrorsByTypeView } from '@/features/errors-by-type'
import { Button } from '@/components/ui/button'
import { logout } from './login/actions'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>
}) {
  const { fromTimestamp, toTimestamp } = parseRange(await searchParams)

  // Re-key Suspense boundaries on the range so changing the filter shows the
  // skeleton again while the server refetches.
  const rangeKey = `${fromTimestamp}_${toTimestamp}`
  const views = [
    UniqueContactsView,
    CostByBusinessView,
    AvgCostPerContactView,
    AvgTraceCostView,
    AvgTracesPerSessionView,
    TopConsumptionContactsView,
    ErrorsByTypeView,
  ]

  return (
    <div className="app">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Suspense fallback={null}>
          <GlobalFiltersBar />
        </Suspense>
        <form action={logout}>
          <Button type="submit" variant="outline" size="sm">
            Sign out
          </Button>
        </form>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {views.map((View, i) => (
          <Suspense key={`${i}_${rangeKey}`} fallback={<ChartSkeleton />}>
            <View fromTimestamp={fromTimestamp} toTimestamp={toTimestamp} />
          </Suspense>
        ))}
      </div>
    </div>
  )
}

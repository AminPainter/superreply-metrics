import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface ChartSkeletonProps {
  /** Approximate height of the chart body skeleton, in pixels. */
  height?: number
}

/** Suspense fallback shown while a chart's server data is streaming in. */
export function ChartSkeleton({ height = 240 }: ChartSkeletonProps) {
  return (
    <Card>
      <CardHeader>
        <div className="bg-muted h-5 w-48 animate-pulse rounded" />
        <div className="bg-muted mt-2 h-3 w-72 animate-pulse rounded" />
      </CardHeader>
      <CardContent>
        <div
          className="bg-muted w-full animate-pulse rounded"
          style={{ height }}
        />
      </CardContent>
    </Card>
  )
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getAvgTraceCost } from '../data/getAvgTraceCost'
import { AvgTraceCostChart } from './AvgTraceCostChart'

interface Props {
  fromTimestamp: string
  toTimestamp?: string
}

export async function AvgTraceCostView({ fromTimestamp, toTimestamp }: Props) {
  let body
  try {
    const data = await getAvgTraceCost({ fromTimestamp, toTimestamp })
    body =
      !data || data.length === 0 ? (
        <p className="text-muted-foreground text-sm">No data.</p>
      ) : (
        <AvgTraceCostChart data={data} />
      )
  } catch (e) {
    body = <p className="text-destructive text-sm">Error: {(e as Error).message}</p>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Average Trace Cost per Business</CardTitle>
        <CardDescription>
          Mean cost per <code>trace_id</code> in <code>open_ai_consumption</code>, grouped by{' '}
          <code>business_id</code>. Highest bar = most expensive business per call.
        </CardDescription>
      </CardHeader>
      <CardContent>{body}</CardContent>
    </Card>
  )
}

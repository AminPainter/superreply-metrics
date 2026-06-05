import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getErrorsByType } from '../data/getErrorsByType'
import { ErrorsByTypeChart } from './ErrorsByTypeChart'

interface Props {
  fromTimestamp: string
  toTimestamp?: string
}

export async function ErrorsByTypeView({ fromTimestamp, toTimestamp }: Props) {
  let body
  try {
    const data = await getErrorsByType({ fromTimestamp, toTimestamp })
    body = !data || data.length === 0
      ? <p className="text-muted-foreground text-sm">No errors.</p>
      : <ErrorsByTypeChart data={data} />
  } catch (e) {
    body = <p className="text-destructive text-sm">Error: {(e as Error).message}</p>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Total Errors by Type</CardTitle>
        <CardDescription>
          Distinct <code>trace_id</code> grouped by <code>error_category</code> in{' '}
          <code>open_ai_consumption</code>. Highest bar = most frequent error type.
        </CardDescription>
      </CardHeader>
      <CardContent>{body}</CardContent>
    </Card>
  )
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getAvgTracesPerSession } from '../data/getAvgTracesPerSession'
import { AvgTracesPerSessionChart } from './AvgTracesPerSessionChart'

interface Props {
  fromTimestamp: string
  toTimestamp?: string
}

export async function AvgTracesPerSessionView({ fromTimestamp, toTimestamp }: Props) {
  let body
  try {
    const data = await getAvgTracesPerSession({ fromTimestamp, toTimestamp })
    body = !data || data.length === 0
      ? <p className="text-muted-foreground text-sm">No data.</p>
      : <AvgTracesPerSessionChart data={data} />
  } catch (e) {
    body = <p className="text-destructive text-sm">Error: {(e as Error).message}</p>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Average Traces per Session</CardTitle>
        <CardDescription>
          Distinct <code>trace_id</code> ÷ distinct <code>contact_id</code>, per{' '}
          <code>business_id</code> in <code>open_ai_consumption</code>. Higher = longer
          conversations.
        </CardDescription>
      </CardHeader>
      <CardContent>{body}</CardContent>
    </Card>
  )
}

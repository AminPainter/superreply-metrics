import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getTopConsumptionContacts } from '../data/getTopConsumptionContacts'
import { TopConsumptionContactsChart } from './TopConsumptionContactsChart'

interface Props {
  fromTimestamp: string
  toTimestamp?: string
}

export async function TopConsumptionContactsView({ fromTimestamp, toTimestamp }: Props) {
  let body
  try {
    const data = await getTopConsumptionContacts({ fromTimestamp, toTimestamp })
    body = !data || data.length === 0
      ? <p className="text-muted-foreground text-sm">No data.</p>
      : <TopConsumptionContactsChart data={data} />
  } catch (e) {
    body = <p className="text-destructive text-sm">Error: {(e as Error).message}</p>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Consumption Contacts</CardTitle>
        <CardDescription>
          Contacts ranked by total <code>total_cost_usd</code> in{' '}
          <code>open_ai_consumption</code>, descending. Highest bar = most expensive conversation.
        </CardDescription>
      </CardHeader>
      <CardContent>{body}</CardContent>
    </Card>
  )
}

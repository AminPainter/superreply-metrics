import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getCostByBusiness } from '../data/getCostByBusiness'
import { CostByBusinessChart } from './CostByBusinessChart'

interface Props {
  fromTimestamp: string
  toTimestamp?: string
}

export async function CostByBusinessView({ fromTimestamp, toTimestamp }: Props) {
  let body
  try {
    const data = await getCostByBusiness({ fromTimestamp, toTimestamp })
    body = !data || data.length === 0
      ? <p className="text-muted-foreground text-sm">No data.</p>
      : <CostByBusinessChart data={data} />
  } catch (e) {
    body = <p className="text-destructive text-sm">Error: {(e as Error).message}</p>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cost Per Business</CardTitle>
        <CardDescription>
          Sum of <code>total_cost_usd</code> per <code>business_id</code> in <code>open_ai_consumption</code>.
        </CardDescription>
      </CardHeader>
      <CardContent>{body}</CardContent>
    </Card>
  )
}

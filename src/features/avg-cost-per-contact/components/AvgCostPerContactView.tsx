import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getUniqueContactsByBusiness } from '@/features/unique-contacts/data/getUniqueContactsByBusiness'
import { getCostByBusiness } from '@/features/cost-by-business/data/getCostByBusiness'
import type { AvgCostPerContact } from '../types'
import { AvgCostPerContactChart } from './AvgCostPerContactChart'

interface Props {
  fromTimestamp: string
  toTimestamp?: string
}

export async function AvgCostPerContactView({ fromTimestamp, toTimestamp }: Props) {
  let body
  try {
    const [contacts, cost] = await Promise.all([
      getUniqueContactsByBusiness({ fromTimestamp, toTimestamp }),
      getCostByBusiness({ fromTimestamp, toTimestamp }),
    ])

    const costByBusiness = new Map(cost.map((row) => [row.businessId, row.totalCost]))

    const data: AvgCostPerContact[] = contacts
      .map((row) => {
        const totalCost = costByBusiness.get(row.businessId) ?? 0
        return {
          businessId: row.businessId,
          avgCostPerContact: row.uniqueContacts > 0 ? totalCost / row.uniqueContacts : 0,
          totalCost,
          contacts: row.uniqueContacts,
        }
      })
      .filter((row) => row.avgCostPerContact > 0)
      .sort((a, b) => b.avgCostPerContact - a.avgCostPerContact)

    body = data.length === 0
      ? <p className="text-muted-foreground text-sm">No data.</p>
      : <AvgCostPerContactChart data={data} />
  } catch (e) {
    body = <p className="text-destructive text-sm">Error: {(e as Error).message}</p>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Average Cost per Contact</CardTitle>
        <CardDescription>
          <code>sum(total_cost_usd)</code> ÷ distinct <code>contact_id</code>, per{' '}
          <code>business_id</code> in <code>open_ai_consumption</code>.
        </CardDescription>
      </CardHeader>
      <CardContent>{body}</CardContent>
    </Card>
  )
}

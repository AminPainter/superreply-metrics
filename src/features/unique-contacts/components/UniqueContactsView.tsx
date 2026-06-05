import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getUniqueContactsByBusiness } from '../data/getUniqueContactsByBusiness'
import { UniqueContactsChart } from './UniqueContactsChart'

interface Props {
  fromTimestamp: string
  toTimestamp?: string
}

export async function UniqueContactsView({ fromTimestamp, toTimestamp }: Props) {
  let body
  try {
    const data = await getUniqueContactsByBusiness({ fromTimestamp, toTimestamp })
    body = !data || data.length === 0
      ? <p className="text-muted-foreground text-sm">No data.</p>
      : <UniqueContactsChart data={data} />
  } catch (e) {
    body = <p className="text-destructive text-sm">Error: {(e as Error).message}</p>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Unique Contacts Per Business</CardTitle>
        <CardDescription>
          Distinct <code>contact_id</code> per <code>business_id</code> in <code>open_ai_consumption</code>.
        </CardDescription>
      </CardHeader>
      <CardContent>{body}</CardContent>
    </Card>
  )
}

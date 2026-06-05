import 'server-only'
import { supabase } from '@/lib/supabase'
import type { TopConsumptionContact } from '../types'

interface GetOptions {
  fromTimestamp: string
  toTimestamp?: string
}

export async function getTopConsumptionContacts(
  opts: GetOptions,
): Promise<TopConsumptionContact[]> {
  const { data, error } = await supabase.rpc('top_consumption_contacts', {
    from_ts: opts.fromTimestamp,
    to_ts: opts.toTimestamp,
  })
  if (error) throw new Error(error.message)

  return (data ?? []).map((r) => ({
    contactId: String(r.contact_id),
    totalCost: Number(r.total_cost),
  }))
}

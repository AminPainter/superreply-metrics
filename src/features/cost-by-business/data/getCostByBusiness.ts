import 'server-only'
import { supabase } from '@/lib/supabase'
import type { CostByBusiness } from '../types'

interface GetOptions {
  fromTimestamp: string
  toTimestamp?: string
}

export async function getCostByBusiness(opts: GetOptions): Promise<CostByBusiness[]> {
  const { data, error } = await supabase.rpc('cost_by_business', {
    from_ts: opts.fromTimestamp,
    to_ts: opts.toTimestamp,
  })
  if (error) throw new Error(error.message)

  return (data ?? []).map((r) => ({
    businessId: String(r.business_id),
    totalCost: Number(r.total_cost),
  }))
}

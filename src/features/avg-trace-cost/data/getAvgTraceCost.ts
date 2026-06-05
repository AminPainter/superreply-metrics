import 'server-only'
import { supabase } from '@/lib/supabase'
import type { AvgTraceCost } from '../types'

interface GetOptions {
  fromTimestamp: string
  toTimestamp?: string
}

export async function getAvgTraceCost(opts: GetOptions): Promise<AvgTraceCost[]> {
  const { data, error } = await supabase.rpc('avg_trace_cost_by_business', {
    from_ts: opts.fromTimestamp,
    to_ts: opts.toTimestamp,
  })
  if (error) throw new Error(error.message)

  return (data ?? []).map((r) => ({
    businessId: String(r.business_id),
    avgTraceCost: Number(r.avg_trace_cost),
  }))
}

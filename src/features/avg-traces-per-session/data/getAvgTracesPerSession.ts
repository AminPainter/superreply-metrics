import 'server-only'
import { supabase } from '@/lib/supabase'
import type { AvgTracesPerSession } from '../types'

interface GetOptions {
  fromTimestamp: string
  toTimestamp?: string
}

export async function getAvgTracesPerSession(
  opts: GetOptions,
): Promise<AvgTracesPerSession[]> {
  const { data, error } = await supabase.rpc('avg_traces_per_session_by_business', {
    from_ts: opts.fromTimestamp,
    to_ts: opts.toTimestamp,
  })
  if (error) throw new Error(error.message)

  return (data ?? []).map((r) => ({
    businessId: String(r.business_id),
    avgTracesPerSession: Number(r.avg_traces_per_session),
    traces: Number(r.traces),
    sessions: Number(r.sessions),
  }))
}

import 'server-only'
import { supabase } from '@/lib/supabase'
import type { ErrorsByType } from '../types'

interface GetOptions {
  fromTimestamp: string
  toTimestamp?: string
}

export async function getErrorsByType(opts: GetOptions): Promise<ErrorsByType[]> {
  const { data, error } = await supabase.rpc('errors_by_type', {
    from_ts: opts.fromTimestamp,
    to_ts: opts.toTimestamp,
  })
  if (error) throw new Error(error.message)

  return (data ?? []).map((r) => ({
    errorType: r.error_type,
    count: Number(r.count),
  }))
}

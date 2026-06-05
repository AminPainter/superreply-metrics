import 'server-only'
import { supabase } from '@/lib/supabase'
import type { ContactsByBusiness } from '../types'

interface GetOptions {
  fromTimestamp: string
  toTimestamp?: string
}

export async function getUniqueContactsByBusiness(
  opts: GetOptions,
): Promise<ContactsByBusiness[]> {
  const { data, error } = await supabase.rpc('unique_contacts_by_business', {
    from_ts: opts.fromTimestamp,
    to_ts: opts.toTimestamp,
  })
  if (error) throw new Error(error.message)

  return (data ?? []).map((r) => ({
    businessId: String(r.business_id),
    uniqueContacts: r.unique_contacts,
  }))
}

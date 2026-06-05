import 'server-only'
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/types/database'

// Server-only Supabase client. These env vars are NOT prefixed with
// NEXT_PUBLIC_, so Next.js never inlines them into the client bundle — the
// key stays on the server. Importing this module from a Client Component
// throws at build time (via `server-only`).
const url = process.env.SUPABASE_URL
const key = process.env.SUPABASE_KEY

if (!url || !key) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_KEY')
}

export const supabase = createClient<Database>(url, key)

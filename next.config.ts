import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Server-rendered app (App Router + RSC). Data fetching runs on the server,
  // so the Supabase key never reaches the browser bundle.
}

export default nextConfig

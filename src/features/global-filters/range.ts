/**
 * The global date range is stored in the URL search params (`?from=&to=`) as
 * ISO timestamps. The URL is the single source of truth: the server reads it to
 * fetch data, and the client picker writes to it to trigger a refetch.
 */
export interface DashboardRange {
  fromTimestamp: string
  toTimestamp: string
}

/** Raw search params as handed to a Server Component `page` (already awaited). */
export type RawSearchParams = Record<string, string | string[] | undefined>

const DEFAULT_WINDOW_MS = 30 * 24 * 60 * 60 * 1000

function isValidIso(value: string | undefined): value is string {
  return !!value && !Number.isNaN(Date.parse(value))
}

/**
 * Resolve the active date range from URL search params, defaulting to the last
 * 30 days when absent or malformed.
 */
export function parseRange(searchParams: RawSearchParams): DashboardRange {
  const fromParam = Array.isArray(searchParams.from) ? searchParams.from[0] : searchParams.from
  const toParam = Array.isArray(searchParams.to) ? searchParams.to[0] : searchParams.to

  const to = isValidIso(toParam) ? new Date(toParam) : new Date()
  const from = isValidIso(fromParam)
    ? new Date(fromParam)
    : new Date(to.getTime() - DEFAULT_WINDOW_MS)

  return {
    fromTimestamp: from.toISOString(),
    toTimestamp: to.toISOString(),
  }
}

// Minimal credential auth. The username/password live in env vars; there is no
// user database. A successful login sets an httpOnly session cookie whose value
// is HMAC-SHA256(username) keyed by the password — so the cookie can be verified
// without storing the plaintext password, and can't be forged without it.
//
// This module is runtime-agnostic on purpose: it uses Web Crypto (globalThis
// crypto.subtle), which exists in both the Node server (server actions) and the
// Edge runtime (middleware). It deliberately does NOT import next/headers, since
// middleware reads cookies off the request instead.

export const SESSION_COOKIE = 'dashboard_session'

function getCredentials() {
  const username = process.env.AUTH_USERNAME
  const password = process.env.AUTH_PASSWORD
  if (!username || !password) {
    throw new Error('Missing AUTH_USERNAME or AUTH_PASSWORD')
  }
  return { username, password }
}

// Constant-time string comparison to avoid leaking length/content via timing.
function timingSafeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder()
  const ab = enc.encode(a)
  const bb = enc.encode(b)
  // Compare against the longer length so the loop count doesn't reveal a match
  // on length alone; a length mismatch can never return true.
  const len = Math.max(ab.length, bb.length)
  let diff = ab.length ^ bb.length
  for (let i = 0; i < len; i++) {
    diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0)
  }
  return diff === 0
}

async function hmac(message: string, key: string): Promise<string> {
  const enc = new TextEncoder()
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(key),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', cryptoKey, enc.encode(message))
  // base64url-encode the signature bytes.
  let bin = ''
  for (const byte of new Uint8Array(sig)) bin += String.fromCharCode(byte)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export async function verifyCredentials(
  username: string,
  password: string,
): Promise<boolean> {
  const creds = getCredentials()
  // Evaluate both comparisons regardless of the first result (no short-circuit)
  // to keep the timing independent of which field is wrong.
  const userOk = timingSafeEqual(username, creds.username)
  const passOk = timingSafeEqual(password, creds.password)
  return userOk && passOk
}

export async function createSessionToken(): Promise<string> {
  const { username, password } = getCredentials()
  return hmac(username, password)
}

export async function isValidSessionToken(
  token: string | undefined,
): Promise<boolean> {
  if (!token) return false
  const expected = await createSessionToken()
  return timingSafeEqual(token, expected)
}

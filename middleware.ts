import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE, isValidSessionToken } from '@/lib/auth'

export async function middleware(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value

  if (await isValidSessionToken(token)) {
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  url.pathname = '/login'
  url.search = ''
  return NextResponse.redirect(url)
}

export const config = {
  // Protect everything except the login route, Next internals, and the
  // favicon. The login server action POSTs back to /login, so it's covered too.
  matcher: ['/((?!login|_next/static|_next/image|favicon.ico).*)'],
}

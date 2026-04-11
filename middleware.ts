import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/sso-callback(.*)',
  '/api/webhooks/(.*)',
  '/api/health',
])

const isOnboardingRoute = createRouteMatcher(['/onboarding'])

export default clerkMiddleware(async (auth, req) => {
  const { userId, orgId } = await auth()

  // Require authentication for non-public routes
  if (!isPublicRoute(req) && !userId) {
    auth.protect()
  }

  if (!userId) return // public route, not authenticated — let through

  const pathname = req.nextUrl.pathname

  // Authenticated + no org + not on onboarding + not an API call → go to onboarding
  if (!orgId && !isOnboardingRoute(req) && !pathname.startsWith('/api/')) {
    return NextResponse.redirect(new URL('/onboarding', req.url))
  }

  // Authenticated + has org + visiting onboarding → go to dashboard
  if (orgId && isOnboardingRoute(req)) {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }
})

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}

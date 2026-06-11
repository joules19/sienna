import { createServerClient } from '@supabase/ssr';
import { type NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Refresh the Supabase session cookie on every navigated request so JWTs
  // don't silently expire between server-component renders.
  if (supabaseUrl && supabaseKey) {
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(toSet) {
          toSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          toSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    });
    // IMPORTANT: getUser() must be called here — do not move it after the admin
    // check, otherwise the cookie refresh races with the redirect.
    await supabase.auth.getUser();
  }

  const { pathname } = request.nextUrl;

  // Admin panel — cookie-based auth (separate from Supabase user auth).
  const adminToken = request.cookies.get('admin_token')?.value;
  const adminSecret = process.env.ADMIN_SECRET;
  const isAuthenticated = !!adminSecret && adminToken === adminSecret;

  if (pathname.startsWith('/admin/login')) {
    // Already logged in → skip the login page and go straight to dashboard.
    if (isAuthenticated) {
      const dest = request.nextUrl.searchParams.get('from') ?? '/admin';
      return NextResponse.redirect(new URL(dest, request.url));
    }
  } else if (pathname.startsWith('/admin')) {
    // Protected admin routes → bounce to login if not authenticated.
    if (!isAuthenticated) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Run on every path except:
     * - Next.js internals (_next/static, _next/image)
     * - Public assets (favicon, /assets/)
     * - Stripe webhook (needs raw body — must not be intercepted)
     */
    '/((?!_next/static|_next/image|favicon\\.ico|assets/|api/webhooks).*)',
  ],
};

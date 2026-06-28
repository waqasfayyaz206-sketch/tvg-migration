import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { isOpsEmail } from '@/lib/auth';

// CRM access gate — operations team only.
// Every /crm/* route (except the login page) requires a valid Supabase
// team session AND an email on the ops allowlist (currently Moses & Anuj).
// Unauthorized visitors are redirected to /crm/login. Public clients never
// authenticate, so they can never reach the CRM; their data enters the
// system only via server-side lead ingestion.
export async function middleware(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const path = request.nextUrl.pathname;
  const isLoginPage = path === '/crm/login';

  // Unconfigured local scaffold (no Supabase env): allow through so the
  // CRM is previewable. In production these vars are always set, so the
  // gate below is always active. See README.
  if (!url || !anonKey) {
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Allowed = signed in AND on the ops allowlist (Moses & Anuj for now).
  const allowed = isOpsEmail(user?.email);

  // Not allowed → send to login. If they're signed in but simply not on the
  // allowlist, flag it so the login page can explain (and avoid a bounce loop).
  if (!allowed && !isLoginPage) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/crm/login';
    redirectUrl.search = '';
    redirectUrl.searchParams.set('next', path);
    if (user) redirectUrl.searchParams.set('error', 'unauthorized');
    return NextResponse.redirect(redirectUrl);
  }

  // Allowed and already on the login page → go straight to the dashboard.
  if (allowed && isLoginPage) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/crm';
    redirectUrl.search = '';
    return NextResponse.redirect(redirectUrl);
  }

  return response;
}

export const config = {
  matcher: ['/crm/:path*'],
};

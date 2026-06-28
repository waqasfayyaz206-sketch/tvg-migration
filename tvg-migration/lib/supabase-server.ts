import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

// Server-side Supabase client (Server Components / Route Handlers).
// Reads the team member's session from cookies so server code can
// confirm who is logged in before showing CRM data.
export function createServerComponentClient() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component — cookies are read-only here.
            // Session refresh is handled by middleware instead.
          }
        },
      },
    },
  );
}

/** Returns the currently authenticated team member, or null. */
export async function getTeamUser() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return null; // unconfigured scaffold
  const supabase = createServerComponentClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

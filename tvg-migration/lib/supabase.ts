import { createBrowserClient } from '@supabase/ssr';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// ── Public (browser) client ────────────────────────────────────────
// Cookie-based session so the Next.js middleware can read the team
// member's auth state on the server and gate the CRM. Governed by RLS.
// Lazily instantiated so the app builds without env vars present.
let browserClient: SupabaseClient | null = null;

function getSupabase(): SupabaseClient {
  if (!browserClient) {
    browserClient = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );
  }
  return browserClient;
}

export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop, receiver) {
    return Reflect.get(getSupabase(), prop, receiver);
  },
});

// ── Server-only service client ─────────────────────────────────────
// Uses the service-role key and BYPASSES RLS. This is how public client
// submissions (enquiry form / payment) are written into the team-only
// `leads` table from API routes — clients never touch the table directly.
// Only import from API routes / server actions, never from the browser.
export function createServiceClient() {
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_KEY!,
    { auth: { persistSession: false } },
  );
}

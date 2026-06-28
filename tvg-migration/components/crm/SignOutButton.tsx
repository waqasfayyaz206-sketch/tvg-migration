'use client';

import { supabase } from '@/lib/supabase';

export function SignOutButton() {
  async function signOut() {
    await supabase.auth.signOut();
    window.location.href = '/crm/login';
  }

  return (
    <button
      type="button"
      onClick={signOut}
      className="text-sm text-muted transition hover:text-ink"
    >
      Sign out
    </button>
  );
}

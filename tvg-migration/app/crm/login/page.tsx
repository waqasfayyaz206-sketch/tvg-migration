'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

// Team login — handoff brief Section 8 (Supabase Auth, email + password).
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // A signed-in account that isn't on the ops allowlist gets bounced here
  // with ?error=unauthorized. Surface it and sign that session out so the
  // form is usable again.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('error') === 'unauthorized') {
      setError("This account doesn't have CRM access. Contact an administrator.");
      supabase.auth.signOut();
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    // Return the team member to wherever the gate intercepted them.
    const next = new URLSearchParams(window.location.search).get('next');
    window.location.href = next && next.startsWith('/crm') ? next : '/crm';
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-lg border bg-white p-8 shadow-card"
      >
        <h1 className="font-display text-2xl font-bold text-ink">TVG CRM</h1>
        <p className="text-sm text-muted">Team login</p>

        <label className="block text-sm">
          <span className="text-muted">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-sm border px-3 py-2"
          />
        </label>

        <label className="block text-sm">
          <span className="text-muted">Password</span>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-sm border px-3 py-2"
          />
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-sm bg-accent py-2 font-medium text-white transition hover:bg-accent-dark disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}

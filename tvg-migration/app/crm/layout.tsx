import Link from 'next/link';
import { getTeamUser } from '@/lib/supabase-server';
import { SignOutButton } from '@/components/crm/SignOutButton';

// CRM shell — operations team only. Access is gated by middleware.ts,
// which redirects unauthenticated visitors to /crm/login. This server
// component additionally surfaces the signed-in team member.
export default async function CrmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getTeamUser();

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/crm" className="font-display text-lg font-bold text-ink">
            TVG CRM
          </Link>
          <nav className="flex items-center gap-6 text-sm text-muted">
            <Link href="/crm" className="hover:text-ink">
              Pipeline
            </Link>
            <Link href="/crm/leads" className="hover:text-ink">
              Leads
            </Link>
            {user?.email && (
              <span className="hidden text-muted sm:inline" title="Signed-in team member">
                {user.email}
              </span>
            )}
            <SignOutButton />
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
    </div>
  );
}

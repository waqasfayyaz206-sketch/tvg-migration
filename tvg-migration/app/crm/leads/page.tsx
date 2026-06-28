import Link from 'next/link';
import { COUNTRIES } from '@/lib/countries';
import { DEMO_LEADS } from '@/lib/demo-leads';
import { timeSince } from '@/lib/utils';

// All leads table — handoff brief Section 8 (list view with sort/filter).
// TODO: replace DEMO_LEADS with a Supabase query; wire sort/filter by status,
// country, date, and assigned team member.
export default function LeadsListPage() {
  const leads = DEMO_LEADS;

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-ink">All Leads</h1>

      <div className="overflow-hidden rounded-md border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Nationality</th>
              <th className="px-4 py-3 font-medium">Country</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Assigned</th>
              <th className="px-4 py-3 font-medium">Created</th>
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 && (
              <tr>
                <td className="px-4 py-6 text-center text-muted" colSpan={6}>
                  No leads yet.{' '}
                  <Link href="/crm" className="text-accent hover:underline">
                    View pipeline
                  </Link>
                </td>
              </tr>
            )}
            {leads.map((lead) => {
              const flag = COUNTRIES.find((c) => c.id === lead.country_id)?.flag ?? '🌍';
              return (
                <tr key={lead.id} className="border-t hover:bg-surface/50">
                  <td className="px-4 py-3">
                    <Link href={`/crm/leads/${lead.id}`} className="font-medium text-ink hover:text-accent">
                      {lead.full_name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted">{lead.nationality ?? '—'}</td>
                  <td className="px-4 py-3">
                    {flag} {lead.country_name}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-sm bg-accent-bg px-2 py-1 text-xs font-medium text-accent">
                      {lead.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted">{lead.assigned_to ?? 'Unassigned'}</td>
                  <td className="px-4 py-3 text-muted">{timeSince(lead.created_at)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

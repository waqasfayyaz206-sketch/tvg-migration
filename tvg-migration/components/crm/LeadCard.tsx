import Link from 'next/link';
import type { Lead } from '@/types';
import { COUNTRIES } from '@/lib/countries';
import { timeSince } from '@/lib/utils';

// Kanban card — handoff brief Section 8.
// Shows: name, nationality, country flag, time since created, assigned to.
export function LeadCard({ lead }: { lead: Lead }) {
  const flag = COUNTRIES.find((c) => c.id === lead.country_id)?.flag ?? '🌍';

  return (
    <Link
      href={`/crm/leads/${lead.id}`}
      className="block rounded-md border bg-white p-3 shadow-card transition-transform hover:-translate-y-0.5 hover:shadow-lift"
    >
      <div className="flex items-center justify-between">
        <p className="font-medium text-ink">{lead.full_name}</p>
        <span className="text-lg">{flag}</span>
      </div>
      <p className="text-xs text-muted">{lead.nationality ?? '—'}</p>
      <div className="mt-2 flex items-center justify-between text-xs text-muted">
        <span>{lead.assigned_to ?? 'Unassigned'}</span>
        <span>{timeSince(lead.created_at)}</span>
      </div>
    </Link>
  );
}

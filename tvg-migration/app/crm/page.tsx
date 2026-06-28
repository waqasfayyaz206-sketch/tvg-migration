import { StatsBar } from '@/components/crm/StatsBar';
import { Pipeline } from '@/components/crm/Pipeline';
import { DEMO_LEADS } from '@/lib/demo-leads';

// CRM dashboard / pipeline — handoff brief Section 8.
// TODO: replace DEMO_LEADS with a Supabase query once the DB is wired.
export default function CrmDashboardPage() {
  const leads = DEMO_LEADS;
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Pipeline</h1>
        <p className="text-sm text-muted">Drag leads between stages as they progress.</p>
      </div>
      <StatsBar leads={leads} />
      <Pipeline leads={leads} />
    </div>
  );
}

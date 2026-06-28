import type { Lead } from '@/types';
import { COUNTRIES } from '@/lib/countries';

// Dashboard stats bar — handoff brief Section 8.
// Computes from whatever leads are passed (demo or live Supabase data).
export function StatsBar({ leads = [] }: { leads?: Lead[] }) {
  const thisMonth = leads.filter((l) => {
    const d = new Date(l.created_at);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  const closed = leads.filter((l) =>
    ['delivered', 'review_requested'].includes(l.status),
  ).length;
  const conversion = leads.length ? Math.round((closed / leads.length) * 100) : 0;

  const counts = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.country_id] = (acc[l.country_id] ?? 0) + 1;
    return acc;
  }, {});
  const topId = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
  const topCountry = COUNTRIES.find((c) => c.id === topId);

  const stats = [
    { label: 'Leads this month', value: thisMonth ? String(thisMonth) : '—' },
    { label: 'Conversion rate', value: leads.length ? `${conversion}%` : '—' },
    { label: 'Open leads', value: String(leads.length - closed) },
    { label: 'Top country', value: topCountry ? `${topCountry.flag} ${topCountry.name}` : '—' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-md border bg-white p-4 shadow-card">
          <p className="text-xs uppercase tracking-wide text-muted">{s.label}</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">{s.value}</p>
        </div>
      ))}
    </div>
  );
}

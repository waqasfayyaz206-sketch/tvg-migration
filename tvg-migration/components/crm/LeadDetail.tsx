// Lead detail — handoff brief Section 8.
// Full contact info, visa + amount, status timeline, internal notes,
// quick actions (mark contacted, request docs, WhatsApp client, next stage),
// and a document checklist.
//
// TODO: load the lead + lead_events from Supabase by leadId and wire actions.
export function LeadDetail({ leadId }: { leadId: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <section className="rounded-md border bg-white p-6 shadow-card">
          <h1 className="font-display text-xl font-bold text-ink">Lead detail</h1>
          <p className="text-sm text-muted">ID: {leadId}</p>
          {/* Contact info, visa requested, amount paid / outstanding */}
        </section>

        <section className="rounded-md border bg-white p-6 shadow-card">
          <h2 className="text-sm font-semibold text-ink">Timeline</h2>
          <p className="mt-2 text-sm text-muted">Status changes will appear here.</p>
        </section>

        <section className="rounded-md border bg-white p-6 shadow-card">
          <h2 className="text-sm font-semibold text-ink">Internal notes</h2>
          <textarea
            className="mt-2 w-full rounded-sm border px-3 py-2 text-sm"
            rows={4}
            placeholder="Team-only notes…"
          />
        </section>
      </div>

      <aside className="space-y-4">
        <section className="rounded-md border bg-white p-6 shadow-card">
          <h2 className="text-sm font-semibold text-ink">Quick actions</h2>
          <div className="mt-3 grid gap-2">
            <ActionButton>Mark contacted</ActionButton>
            <ActionButton>Request documents</ActionButton>
            <ActionButton>WhatsApp client</ActionButton>
            <ActionButton>Move to next stage</ActionButton>
          </div>
        </section>

        <section className="rounded-md border bg-white p-6 shadow-card">
          <h2 className="text-sm font-semibold text-ink">Document checklist</h2>
          <p className="mt-2 text-sm text-muted">Check off items as received.</p>
        </section>
      </aside>
    </div>
  );
}

function ActionButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="rounded-sm border px-3 py-2 text-sm text-ink transition hover:bg-surface"
    >
      {children}
    </button>
  );
}

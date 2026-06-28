'use client';

import type { Lead, LeadStatus } from '@/types';
import { LeadCard } from './LeadCard';

// Kanban pipeline — handoff brief Sections 6 & 8.
// Stages in order; drag-and-drop between columns to be wired in P1.
export const PIPELINE_STAGES: { id: LeadStatus; label: string }[] = [
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'documents_requested', label: 'Docs requested' },
  { id: 'documents_received', label: 'Docs received' },
  { id: 'filed', label: 'Filed' },
  { id: 'appointment_booked', label: 'Appointment' },
  { id: 'approved', label: 'Approved' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'review_requested', label: 'Review requested' },
];

export function Pipeline({ leads = [] }: { leads?: Lead[] }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {PIPELINE_STAGES.map((stage) => {
        const items = leads.filter((l) => l.status === stage.id);
        return (
          <div key={stage.id} className="w-64 shrink-0">
            <div className="flex items-center justify-between px-1 pb-2">
              <h3 className="text-sm font-semibold text-ink">{stage.label}</h3>
              <span className="text-xs text-muted">{items.length}</span>
            </div>
            <div className="min-h-24 space-y-2 rounded-md bg-white/60 p-2">
              {items.length === 0 && (
                <p className="px-1 py-4 text-center text-xs text-muted">No leads</p>
              )}
              {items.map((lead) => (
                <LeadCard key={lead.id} lead={lead} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

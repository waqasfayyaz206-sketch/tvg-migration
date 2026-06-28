import { NextResponse } from 'next/server';
import { notifyTeam } from '@/lib/twilio';
import type { Lead } from '@/types';

// POST /api/notify — WhatsApp ping to the TVG team on a new lead.
// Handoff brief Section 6. Message: "New lead: {name}, {nationality}, {visa}, {phone}".
export async function POST(req: Request) {
  let body: { lead?: Partial<Lead> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const lead = body.lead;
  if (!lead?.full_name || !lead.phone) {
    return NextResponse.json({ error: 'Missing lead fields' }, { status: 400 });
  }

  const message =
    `New lead: ${lead.full_name}` +
    `, ${lead.nationality ?? '—'}` +
    `, ${lead.country_name ?? lead.visa_type ?? '—'}` +
    `, ${lead.phone}`;

  try {
    const results = await notifyTeam(message);
    return NextResponse.json({ sent: results.length });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Notify failed' },
      { status: 500 },
    );
  }
}

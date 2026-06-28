import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServiceClient } from '@/lib/supabase';

// POST /api/leads — create a lead from the enquiry form or a payment.
// Handoff brief Section 6 (lead flow).

const LeadSchema = z.object({
  full_name: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email().optional(),
  nationality: z.string().optional(),
  country_id: z.string().min(1),
  country_name: z.string().min(1),
  visa_type: z.string().optional(),
  notes: z.string().optional(),
  payment_type: z.enum(['inquiry', 'paid']).default('inquiry'),
  amount_aed: z.number().optional(),
  source: z.enum(['website', 'whatsapp', 'referral', 'telegram']).default('website'),
  utm_source: z.string().optional(),
  utm_medium: z.string().optional(),
});

export async function POST(req: Request) {
  const parsed = LeadSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid payload', issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('leads')
    .insert({ ...parsed.data, status: 'new' })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Fire the team WhatsApp ping (best-effort, non-blocking on failure).
  try {
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/notify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lead: data }),
    });
  } catch {
    // notification failure must not break lead creation
  }

  return NextResponse.json({ lead: data }, { status: 201 });
}

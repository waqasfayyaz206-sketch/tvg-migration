import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createPayTabsPayment } from '@/lib/paytabs';

// POST /api/payment/initiate — create a PayTabs hosted payment.
// Handoff brief Section 9.

const InitiateSchema = z.object({
  amount: z.number().positive(), // AED
  customerName: z.string().min(1),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(1),
  countryName: z.string().min(1),
  orderId: z.string().min(1), // internal lead id
});

export async function POST(req: Request) {
  const parsed = InitiateSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid payload', issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  try {
    const result = await createPayTabsPayment(parsed.data);
    if (!result.redirect_url) {
      return NextResponse.json(
        { error: 'PayTabs did not return a redirect_url', result },
        { status: 502 },
      );
    }
    return NextResponse.json({ redirect_url: result.redirect_url, tran_ref: result.tran_ref });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Payment init failed' },
      { status: 500 },
    );
  }
}

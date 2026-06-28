import { NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase';

// POST /api/payment/callback — PayTabs server-to-server webhook.
// Handoff brief Section 9. Updates the matching lead's payment status.
//
// TODO: verify the PayTabs signature header before trusting the payload.
export async function POST(req: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const cartId = payload.cart_id as string | undefined; // = internal lead id
  const tranRef = payload.tran_ref as string | undefined;
  const responseStatus = (payload.payment_result as { response_status?: string } | undefined)
    ?.response_status;

  if (!cartId) {
    return NextResponse.json({ error: 'Missing cart_id' }, { status: 400 });
  }

  // PayTabs: 'A' = Authorised/Approved
  const paymentStatus = responseStatus === 'A' ? 'paid' : 'failed';

  const supabase = createServiceClient();
  const { error } = await supabase
    .from('leads')
    .update({
      payment_status: paymentStatus,
      payment_ref: tranRef,
      payment_type: paymentStatus === 'paid' ? 'paid' : undefined,
      updated_at: new Date().toISOString(),
    })
    .eq('id', cartId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}

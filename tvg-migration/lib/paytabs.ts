// PayTabs integration — handoff brief Section 9.
// Hosted payment page approach (recommended to start).

export interface PaymentParams {
  amount: number; // in AED
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  countryName: string;
  orderId: string; // your internal lead ID
}

export interface PayTabsResponse {
  tran_ref?: string;
  redirect_url?: string;
  [key: string]: unknown;
}

export async function createPayTabsPayment({
  amount,
  customerName,
  customerEmail,
  customerPhone,
  countryName,
  orderId,
}: PaymentParams): Promise<PayTabsResponse> {
  const response = await fetch('https://secure.paytabs.com/payment/request', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      authorization: process.env.PAYTABS_SERVER_KEY!,
    },
    body: JSON.stringify({
      profile_id: process.env.PAYTABS_PROFILE_ID,
      tran_type: 'sale',
      tran_class: 'ecom',
      cart_id: orderId,
      cart_currency: 'AED',
      cart_amount: amount,
      cart_description: `TVG Migration — ${countryName} Visa Application`,
      customer_details: {
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        country: 'AE',
      },
      shipping_details: 'same as billing',
      return: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/success`,
      callback: `${process.env.NEXT_PUBLIC_BASE_URL}/api/payment/callback`,
    }),
  });

  return response.json(); // returns { redirect_url } — send client here
}

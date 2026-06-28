'use client';

import { useState } from 'react';
import type { Country } from '@/types';
import { aed, aedAmount, AED_RATE } from '@/lib/utils';

// Payment screen — handoff brief Sections 9 & 12 (show AED, both USD and AED).
export function PaymentForm({ country }: { country: Country }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [customer, setCustomer] = useState({ name: '', email: '', phone: '' });

  const total = country.price + country.govFee;

  async function pay() {
    setLoading(true);
    setError(null);

    // 1. Create the lead so we have an internal order id.
    const leadRes = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        full_name: customer.name,
        phone: customer.phone,
        email: customer.email || undefined,
        country_id: country.id,
        country_name: country.name,
        visa_type: country.type,
        payment_type: 'paid',
        amount_aed: aedAmount(total),
        source: 'website',
      }),
    });
    const { lead } = await leadRes.json();

    // 2. Initiate the PayTabs hosted payment and redirect.
    const payRes = await fetch('/api/payment/initiate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: aedAmount(total),
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone,
        countryName: country.name,
        orderId: lead.id,
      }),
    });
    const data = await payRes.json();
    setLoading(false);

    if (data.redirect_url) {
      window.location.href = data.redirect_url;
    } else {
      setError(data.error ?? 'Could not start payment.');
    }
  }

  return (
    <div className="rounded-lg border bg-white p-6 shadow-card">
      <h3 className="text-lg font-bold text-ink">
        {country.flag} {country.name} Visa
      </h3>

      <dl className="mt-4 space-y-2 text-sm">
        <Row label="TVG service fee" usd={country.price} />
        <Row label="Government fee" usd={country.govFee} />
        <div className="flex justify-between border-t pt-2 font-semibold text-ink">
          <dt>Total</dt>
          <dd>
            {aed(total)} <span className="text-muted">(${total} USD)</span>
          </dd>
        </div>
      </dl>
      <p className="mt-1 text-xs text-muted">Charged in AED at {AED_RATE} per USD.</p>

      <div className="mt-6 grid gap-3">
        <input
          placeholder="Full name"
          className="rounded-sm border px-3 py-2 text-sm"
          value={customer.name}
          onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
        />
        <input
          placeholder="Email"
          className="rounded-sm border px-3 py-2 text-sm"
          value={customer.email}
          onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
        />
        <input
          placeholder="WhatsApp number"
          className="rounded-sm border px-3 py-2 text-sm"
          value={customer.phone}
          onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
        />
      </div>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <button
        type="button"
        onClick={pay}
        disabled={loading || !customer.name || !customer.phone}
        className="mt-6 w-full rounded-md bg-accent py-3 font-medium text-white transition hover:bg-accent-dark disabled:opacity-60"
      >
        {loading ? 'Redirecting…' : `Pay ${aed(total)}`}
      </button>
    </div>
  );
}

function Row({ label, usd }: { label: string; usd: number }) {
  return (
    <div className="flex justify-between text-muted">
      <dt>{label}</dt>
      <dd>{aed(usd)}</dd>
    </div>
  );
}

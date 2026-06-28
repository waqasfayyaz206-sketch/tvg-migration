'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { COUNTRIES } from '@/lib/countries';

// Enquiry form → POST /api/leads (handoff brief Sections 5, 6).
const EnquirySchema = z.object({
  full_name: z.string().min(1, 'Required'),
  phone: z.string().min(1, 'Required'),
  email: z.string().email().optional().or(z.literal('')),
  nationality: z.string().optional(),
  country_id: z.string().min(1, 'Select a destination'),
  notes: z.string().optional(),
});
type EnquiryForm = z.infer<typeof EnquirySchema>;

export function ContactSection() {
  const { register, handleSubmit, formState } = useForm<EnquiryForm>();
  const [sent, setSent] = useState(false);

  async function onSubmit(values: EnquiryForm) {
    const country = COUNTRIES.find((c) => c.id === values.country_id);
    await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...values,
        email: values.email || undefined,
        country_name: country?.name ?? values.country_id,
        visa_type: country?.type,
        source: 'website',
      }),
    });
    setSent(true);
  }

  return (
    <section id="contact" className="bg-surface">
      <div className="mx-auto max-w-2xl px-6 py-20">
        <h2 className="text-3xl font-bold text-ink">Talk to an expert</h2>
        <p className="mt-2 text-muted">
          Tell us where you want to go. A specialist will reach out on WhatsApp.
        </p>

        {sent ? (
          <p className="mt-8 rounded-md bg-green-bg p-6 text-green">
            Thank you — we’ve received your enquiry and will be in touch shortly.
          </p>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-4">
            <Field label="Full name" error={formState.errors.full_name?.message}>
              <input className="w-full rounded-sm border px-3 py-2" {...register('full_name')} />
            </Field>
            <Field label="WhatsApp number" error={formState.errors.phone?.message}>
              <input className="w-full rounded-sm border px-3 py-2" {...register('phone')} />
            </Field>
            <Field label="Email">
              <input className="w-full rounded-sm border px-3 py-2" {...register('email')} />
            </Field>
            <Field label="Nationality">
              <input className="w-full rounded-sm border px-3 py-2" {...register('nationality')} />
            </Field>
            <Field label="Destination" error={formState.errors.country_id?.message}>
              <select className="w-full rounded-sm border px-3 py-2" {...register('country_id')}>
                <option value="">Select…</option>
                {COUNTRIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Notes">
              <textarea className="w-full rounded-sm border px-3 py-2" rows={3} {...register('notes')} />
            </Field>
            <button
              type="submit"
              disabled={formState.isSubmitting}
              className="rounded-md bg-accent py-3 font-medium text-white transition hover:bg-accent-dark disabled:opacity-60"
            >
              {formState.isSubmitting ? 'Sending…' : 'Send enquiry'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm">
      <span className="text-muted">{label}</span>
      <div className="mt-1">{children}</div>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}

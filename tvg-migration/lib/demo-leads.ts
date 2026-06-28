import type { Lead } from '@/types';

// Sample leads for previewing the CRM UI before Supabase is wired.
// DEMO ONLY — delete once live data is connected. Internal notes are kept
// neutral per the brief's client-discretion rule.
function hoursAgo(h: number): string {
  return new Date(Date.now() - h * 3600_000).toISOString();
}

export const DEMO_LEADS: Lead[] = [
  {
    id: 'demo-1', created_at: hoursAgo(1), updated_at: hoursAgo(1),
    full_name: 'Rahul Mehta', phone: '+971501234567', email: 'rahul@example.com',
    nationality: 'Indian', country_id: 'canada', country_name: 'Canada',
    visa_type: 'Visitor Visa + PR Programs', notes: null,
    payment_type: 'inquiry', amount_aed: null, payment_ref: null, payment_status: 'pending',
    status: 'new', assigned_to: null, priority: 'high', internal_notes: 'Prefers WhatsApp contact.',
    source: 'website', utm_source: null, utm_medium: null,
  },
  {
    id: 'demo-2', created_at: hoursAgo(5), updated_at: hoursAgo(2),
    full_name: 'Aisha Khan', phone: '+971502345678', email: 'aisha@example.com',
    nationality: 'Pakistani', country_id: 'uk', country_name: 'United Kingdom',
    visa_type: 'Standard Visitor Visa', notes: null,
    payment_type: 'inquiry', amount_aed: null, payment_ref: null, payment_status: 'pending',
    status: 'contacted', assigned_to: 'Disha', priority: 'normal', internal_notes: null,
    source: 'whatsapp', utm_source: null, utm_medium: null,
  },
  {
    id: 'demo-3', created_at: hoursAgo(26), updated_at: hoursAgo(20),
    full_name: 'James Okoro', phone: '+971503456789', email: 'james@example.com',
    nationality: 'Nigerian', country_id: 'schengen', country_name: 'Schengen — Europe',
    visa_type: '26-Country Short Stay C Visa', notes: null,
    payment_type: 'paid', amount_aed: 1134, payment_ref: 'TST2100001', payment_status: 'paid',
    status: 'documents_requested', assigned_to: 'Moses', priority: 'normal', internal_notes: null,
    source: 'referral', utm_source: null, utm_medium: null,
  },
  {
    id: 'demo-4', created_at: hoursAgo(50), updated_at: hoursAgo(8),
    full_name: 'Sara Haddad', phone: '+971504567890', email: 'sara@example.com',
    nationality: 'Lebanese', country_id: 'usa', country_name: 'United States',
    visa_type: 'B1/B2 Tourist & Business', notes: null,
    payment_type: 'paid', amount_aed: 1960, payment_ref: 'TST2100002', payment_status: 'paid',
    status: 'filed', assigned_to: 'Anuj', priority: 'urgent', internal_notes: 'VAC appointment pending.',
    source: 'website', utm_source: 'google', utm_medium: 'cpc',
  },
  {
    id: 'demo-5', created_at: hoursAgo(120), updated_at: hoursAgo(12),
    full_name: 'Liu Wei', phone: '+971505678901', email: 'liu@example.com',
    nationality: 'Chinese', country_id: 'japan', country_name: 'Japan',
    visa_type: 'Tourist Visa', notes: null,
    payment_type: 'paid', amount_aed: 694, payment_ref: 'TST2100003', payment_status: 'paid',
    status: 'approved', assigned_to: 'Shilpa', priority: 'normal', internal_notes: null,
    source: 'website', utm_source: null, utm_medium: null,
  },
  {
    id: 'demo-6', created_at: hoursAgo(200), updated_at: hoursAgo(30),
    full_name: 'Omar Farouk', phone: '+971506789012', email: 'omar@example.com',
    nationality: 'Egyptian', country_id: 'singapore', country_name: 'Singapore',
    visa_type: 'Tourist Visa', notes: null,
    payment_type: 'paid', amount_aed: 584, payment_ref: 'TST2100004', payment_status: 'paid',
    status: 'delivered', assigned_to: 'Nazia', priority: 'normal', internal_notes: null,
    source: 'referral', utm_source: null, utm_medium: null,
  },
];

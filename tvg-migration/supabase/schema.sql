-- TVG Migration — Supabase schema (handoff brief Section 7)

-- Leads table
create table leads (
  id            uuid default gen_random_uuid() primary key,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now(),

  -- Contact info
  full_name     text not null,
  phone         text not null,          -- WhatsApp number
  email         text,
  nationality   text,

  -- Visa request
  country_id    text not null,          -- matches COUNTRIES[].id
  country_name  text not null,
  visa_type     text,
  notes         text,

  -- Payment
  payment_type   text default 'inquiry', -- 'inquiry' | 'paid'
  amount_aed     numeric,
  payment_ref    text,                   -- PayTabs transaction ref
  payment_status text default 'pending', -- 'pending' | 'paid' | 'failed'

  -- CRM
  status        text default 'new',
  -- new | contacted | documents_requested | documents_received
  -- filed | appointment_booked | approved | delivered | review_requested
  assigned_to    text,                   -- team member name
  priority       text default 'normal',  -- 'normal' | 'high' | 'urgent'
  internal_notes text,

  -- Source tracking
  source        text default 'website',  -- 'website' | 'whatsapp' | 'referral' | 'telegram'
  utm_source    text,
  utm_medium    text
);

-- Status update history
create table lead_events (
  id          uuid default gen_random_uuid() primary key,
  created_at  timestamptz default now(),
  lead_id     uuid references leads(id) on delete cascade,
  event_type  text not null,   -- 'status_change' | 'note_added' | 'assigned'
  old_value   text,
  new_value   text,
  actor       text             -- team member name
);

-- Row-level security
alter table leads       enable row level security;
alter table lead_events enable row level security;

-- Only authenticated team members (operations) can read/write.
-- Public clients are NEVER authenticated against Supabase, so they cannot
-- read or write these tables directly. Their enquiry-form / payment data is
-- inserted from the server (app/api/leads) using the service-role key, which
-- bypasses RLS. This keeps the CRM ops-only while still letting client
-- submissions flow straight into the pipeline.
create policy "team_access" on leads
  for all using (auth.role() = 'authenticated');
create policy "team_access" on lead_events
  for all using (auth.role() = 'authenticated');

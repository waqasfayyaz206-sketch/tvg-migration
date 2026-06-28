# TVG Migration

Production rebuild of **tvgmigration.com** — a Dubai visa-services website plus an internal CRM, payments, and lead flow. Built from the Claude Code handoff brief.

> **Tagline:** Travel Made Simple.

## Stack

| Concern    | Choice                                            |
| ---------- | ------------------------------------------------- |
| Framework  | Next.js 14 (App Router) + TypeScript (strict)     |
| Styling    | Tailwind CSS + CSS variables for design tokens    |
| Database   | Supabase (PostgreSQL)                             |
| Auth (CRM) | Supabase Auth — email/password for the team       |
| Payments   | PayTabs (AED, Apple Pay) — hosted payment page    |
| Notify     | Twilio (WhatsApp) + Resend (email)                |
| Forms      | React Hook Form + Zod                             |
| Hosting    | Vercel                                            |

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in the credentials
npm run dev
```

Then apply the database schema in your Supabase project:

```bash
# Supabase SQL editor → paste & run:
supabase/schema.sql
```

## Structure

```
app/        Routes — homepage, /visas/[countryId], /crm/*, /api/*
components/  layout · home · payment · crm
lib/        supabase · paytabs · twilio · countries · utils
types/      Lead, Country, TeamMember, Review, LeadEvent
supabase/   schema.sql (leads, lead_events, RLS)
```

## Key conventions (from the brief)

- **Prices display in AED** — USD × 3.67 (`lib/utils.ts → aed()`). Show both on the payment screen.
- **Two separate businesses.** Only the visit-visa line lives here. CBI / second-passport is intentionally **not** on this site.
- **Client-sensitive language.** Use "global mobility", "international optionality", "plan B" — never reference India/crypto/government scrutiny anywhere, including CRM notes.
- **Apple-level standards.** Semantic HTML + ARIA, GPU-composited animations only (`transform`/`opacity`), design tokens via CSS custom properties, TypeScript strict, mobile-first, Lighthouse 95+.

## Build priority

See the brief's Section 11. P0 launch blockers: homepage, country SEO pages, enquiry form → Supabase, PayTabs payment, WhatsApp notify, basic CRM.

## Notes / open questions for the client

- Confirm the contact email: `info@tvgmigration.com` vs `info@jesbim.com` (both seen on the live site).
- PayTabs `return` URL points to `/payment/success` — add that page route when wiring the success screen (the `PaymentSuccess` component is ready in `components/payment/`).

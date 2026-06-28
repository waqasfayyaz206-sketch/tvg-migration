// Shared domain types — handoff brief Sections 3, 7 & 8.

export type CountryCategory = 'popular' | 'americas' | 'europe' | 'asia';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Country {
  id: string;
  flag: string;
  name: string;
  type: string;
  categories: CountryCategory[];
  /** TVG service fee in USD */
  price: number;
  /** Government / embassy fee in USD */
  govFee: number;
  time: string;
  validity: string;
  entries: string;
  difficulty: Difficulty;
  tags: string[];
  photo: string;
  requirements: string[];
  about: string;
}

export interface TeamMember {
  name: string;
  photo: string;
}

export interface Review {
  name: string;
  text: string;
}

// ── CRM ────────────────────────────────────────────────────────────
export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'documents_requested'
  | 'documents_received'
  | 'filed'
  | 'appointment_booked'
  | 'approved'
  | 'delivered'
  | 'review_requested';

export type PaymentType = 'inquiry' | 'paid';
export type PaymentStatus = 'pending' | 'paid' | 'failed';
export type LeadPriority = 'normal' | 'high' | 'urgent';
export type LeadSource = 'website' | 'whatsapp' | 'referral' | 'telegram';

export interface Lead {
  id: string;
  created_at: string;
  updated_at: string;

  // Contact info
  full_name: string;
  phone: string;
  email: string | null;
  nationality: string | null;

  // Visa request
  country_id: string;
  country_name: string;
  visa_type: string | null;
  notes: string | null;

  // Payment
  payment_type: PaymentType;
  amount_aed: number | null;
  payment_ref: string | null;
  payment_status: PaymentStatus;

  // CRM
  status: LeadStatus;
  assigned_to: string | null;
  priority: LeadPriority;
  internal_notes: string | null;

  // Source tracking
  source: LeadSource;
  utm_source: string | null;
  utm_medium: string | null;
}

export type LeadEventType = 'status_change' | 'note_added' | 'assigned';

export interface LeadEvent {
  id: string;
  created_at: string;
  lead_id: string;
  event_type: LeadEventType;
  old_value: string | null;
  new_value: string | null;
  actor: string | null;
}

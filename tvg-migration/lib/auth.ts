// Operations-team allowlist for the CRM.
//
// For now, CRM access is restricted to specific individuals (Moses and Anuj).
// The allowed addresses live in the CRM_ALLOWED_EMAILS env var, comma-separated
// and case-insensitive, so the list can change without a code deploy.
//
// To grant another team member access later, just add their email to the env
// var (and create their Supabase Auth account) — no code change needed.
//
// If CRM_ALLOWED_EMAILS is unset, any authenticated Supabase user is allowed
// (local scaffold default). Production MUST set it to keep access restricted.
export function opsAllowlist(): string[] {
  return (process.env.CRM_ALLOWED_EMAILS ?? '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isOpsEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const list = opsAllowlist();
  if (list.length === 0) return true; // unrestricted scaffold default
  return list.includes(email.toLowerCase());
}

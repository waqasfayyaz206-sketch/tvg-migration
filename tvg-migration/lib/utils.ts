// Shared helpers — handoff brief Section 12, note 1.

/** USD → AED conversion rate (fixed peg). */
export const AED_RATE = 3.67;

/**
 * Convert a USD amount to AED and format for display.
 * Always show prices in AED across the site (brief Section 12).
 */
export function aed(usd: number): string {
  const value = Math.round(usd * AED_RATE);
  return `AED ${value.toLocaleString('en-AE')}`;
}

/** Raw AED numeric value (e.g. for payment amounts). */
export function aedAmount(usd: number): number {
  return Math.round(usd * AED_RATE);
}

export function formatDate(input: string | Date): string {
  const d = typeof input === 'string' ? new Date(input) : input;
  return d.toLocaleDateString('en-AE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Relative "time since" label for CRM cards (e.g. "2h ago"). */
export function timeSince(input: string | Date): string {
  const d = typeof input === 'string' ? new Date(input) : input;
  const seconds = Math.floor((Date.now() - d.getTime()) / 1000);
  const units: [number, string][] = [
    [60, 'm'],
    [3600, 'h'],
    [86400, 'd'],
  ];
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

/** Build a wa.me click-to-chat link from a phone number. */
export function waLink(phone: string, message?: string): string {
  const clean = phone.replace(/[^\d]/g, '');
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${clean}${text}`;
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

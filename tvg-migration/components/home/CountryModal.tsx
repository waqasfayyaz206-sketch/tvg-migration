'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import type { Country } from '@/types';
import { aed } from '@/lib/utils';

// Modal animation per brief Section 2: scale 0.97→1 + translateY 12px→0.
export function CountryModal({
  country,
  onClose,
}: {
  country: Country | null;
  onClose: () => void;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!country) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${country.name} visa`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-xl bg-white p-8 shadow-modal"
        style={{ animation: 'tvg-modal-in 0.3s cubic-bezier(0.16,1,0.3,1)' }}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-4xl">{country.flag}</p>
            <h2 className="mt-2 text-2xl font-bold text-ink">{country.name}</h2>
            <p className="text-sm text-muted">{country.type}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-muted hover:text-ink"
          >
            ✕
          </button>
        </div>

        <p className="mt-4 text-sm text-muted">{country.about}</p>

        <ul className="mt-4 space-y-1 text-sm text-ink">
          {country.requirements.map((r) => (
            <li key={r}>· {r}</li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t pt-4">
          <p className="text-lg font-semibold text-ink">{aed(country.price)}</p>
          <Link
            href={`/visas/${country.id}`}
            className="rounded-md bg-accent px-5 py-2 font-medium text-white transition-transform hover:-translate-y-px hover:bg-accent-dark"
          >
            View full details
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes tvg-modal-in {
          from { opacity: 0; transform: scale(0.97) translateY(12px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}

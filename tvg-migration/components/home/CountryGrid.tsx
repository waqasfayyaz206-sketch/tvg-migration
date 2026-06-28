'use client';

import { useMemo, useState } from 'react';
import type { Country, CountryCategory } from '@/types';
import { COUNTRIES } from '@/lib/countries';
import { CountryCard } from './CountryCard';
import { CountryModal } from './CountryModal';

const FILTERS: { id: 'all' | CountryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'popular', label: 'Popular' },
  { id: 'americas', label: 'Americas' },
  { id: 'europe', label: 'Europe' },
  { id: 'asia', label: 'Asia' },
];

export function CountryGrid() {
  const [filter, setFilter] = useState<'all' | CountryCategory>('all');
  const [selected, setSelected] = useState<Country | null>(null);

  const countries = useMemo(
    () =>
      filter === 'all'
        ? COUNTRIES
        : COUNTRIES.filter((c) => c.categories.includes(filter)),
    [filter],
  );

  return (
    <section id="countries" className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="text-3xl font-bold text-ink">Choose your destination</h2>
      <p className="mt-2 text-muted">Transparent pricing in AED. Fully managed filing.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={
              'rounded-sm px-4 py-2 text-sm font-medium transition ' +
              (filter === f.id
                ? 'bg-ink text-white'
                : 'bg-surface text-muted hover:text-ink')
            }
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((country) => (
          <CountryCard key={country.id} country={country} onSelect={setSelected} />
        ))}
      </div>

      <CountryModal country={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

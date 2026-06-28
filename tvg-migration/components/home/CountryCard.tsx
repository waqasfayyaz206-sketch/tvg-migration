'use client';

import Image from 'next/image';
import type { Country } from '@/types';
import { aed } from '@/lib/utils';

export function CountryCard({
  country,
  onSelect,
}: {
  country: Country;
  onSelect: (country: Country) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(country)}
      aria-label={`View ${country.name} visa details`}
      className="group flex flex-col overflow-hidden rounded-lg border bg-white text-left shadow-card transition-transform duration-300 ease-[cubic-bezier(0.45,0,0.55,1)] hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative h-44 w-full overflow-hidden">
        <Image
          src={country.photo}
          alt={`${country.name} — ${country.type}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-sm bg-white/90 px-2 py-1 text-lg shadow-sm backdrop-blur">
          {country.flag}
        </span>
        <span className="absolute right-3 top-3 rounded-sm bg-black/55 px-2 py-1 text-xs font-medium text-white backdrop-blur">
          {country.difficulty}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-ink">{country.name}</h3>
        <p className="text-sm text-muted">{country.type}</p>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-xs text-muted">From</p>
            <p className="font-semibold text-ink">{aed(country.price)}</p>
          </div>
          <p className="text-xs text-muted">{country.time}</p>
        </div>
      </div>
    </button>
  );
}

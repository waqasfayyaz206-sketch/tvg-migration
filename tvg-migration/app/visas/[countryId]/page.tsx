import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { COUNTRIES, getCountry } from '@/lib/countries';
import { aed } from '@/lib/utils';

// Individual country SEO page — handoff brief Sections 5 & 10.

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ countryId: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { countryId: string };
}): Promise<Metadata> {
  const country = getCountry(params.countryId);
  if (!country) return {};

  return {
    title: `${country.name} Visa from Dubai | TVG Migration`,
    description: `Apply for a ${country.name} visa from Dubai. ${country.about.slice(
      0,
      120,
    )}... Expert visa consultants in Business Bay, Dubai.`,
    keywords: [
      `${country.name} visa Dubai`,
      `${country.name} visa UAE`,
      `${country.name} visa consultants Dubai`,
      `apply ${country.name} visa online Dubai`,
    ],
  };
}

export default function CountryPage({
  params,
}: {
  params: { countryId: string };
}) {
  const country = getCountry(params.countryId);
  if (!country) notFound();

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-4xl px-6 py-16">
        <div className="relative mb-8 h-64 w-full overflow-hidden rounded-xl shadow-card sm:h-80">
          <Image
            src={country.photo}
            alt={`${country.name} — ${country.type}`}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
          <div className="absolute bottom-5 left-6 text-white">
            <p className="text-5xl drop-shadow">{country.flag}</p>
          </div>
        </div>
        <h1 className="text-4xl text-ink">{country.name} Visa from Dubai</h1>
        <p className="mt-2 text-muted">{country.type}</p>

        <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Stat label="From" value={aed(country.price)} />
          <Stat label="Processing" value={country.time} />
          <Stat label="Validity" value={country.validity} />
          <Stat label="Entries" value={country.entries} />
        </dl>

        <section className="mt-10">
          <h2 className="text-2xl text-ink">About this visa</h2>
          <p className="mt-3 text-muted">{country.about}</p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl text-ink">Requirements</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
            {country.requirements.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border bg-surface p-4">
      <dt className="text-xs uppercase tracking-wide text-muted">{label}</dt>
      <dd className="mt-1 font-semibold text-ink">{value}</dd>
    </div>
  );
}

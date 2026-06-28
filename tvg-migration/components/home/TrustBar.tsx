const STATS = [
  { value: '40+', label: 'Countries' },
  { value: '4.9★', label: 'Average rating' },
  { value: 'Dubai', label: 'Business Bay HQ' },
  { value: '100%', label: 'Managed filing' },
];

export function TrustBar() {
  return (
    <section className="border-y bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display text-3xl font-bold text-ink">{s.value}</p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

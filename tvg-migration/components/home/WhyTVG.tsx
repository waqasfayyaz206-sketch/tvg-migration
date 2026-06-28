const REASONS = [
  {
    title: 'Specialists, not generalists',
    body: 'Dedicated teams per region — including one of the strongest Canada practices in Dubai.',
  },
  {
    title: 'Global mobility focus',
    body: 'We help internationally minded clients build optionality and a considered plan B.',
  },
  {
    title: 'End-to-end, fully managed',
    body: 'From paperwork to embassy appointments to submission — we handle the entire process.',
  },
  {
    title: 'A Dubai office you can walk into',
    body: 'Our Business Bay office offers one-to-one, solution-oriented advising in person.',
  },
];

export function WhyTVG() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="text-3xl font-bold text-ink">Why TVG Migration</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {REASONS.map((r) => (
          <div key={r.title} className="rounded-lg border p-6">
            <h3 className="text-lg font-semibold text-ink">{r.title}</h3>
            <p className="mt-2 text-sm text-muted">{r.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

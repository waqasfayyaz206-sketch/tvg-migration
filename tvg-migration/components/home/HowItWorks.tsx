const STEPS = [
  {
    n: '01',
    title: 'Tell us where',
    body: 'Pick your destination and share your travel plans. We confirm the right visa route.',
  },
  {
    n: '02',
    title: 'We prepare everything',
    body: 'Document checklist, forms, and the full dossier — built and reviewed by specialists.',
  },
  {
    n: '03',
    title: 'Appointment & submission',
    body: 'We secure your appointment slot and handle the full embassy submission.',
  },
  {
    n: '04',
    title: 'Approved & ready',
    body: 'Track progress until approval. Your visa, delivered with zero hassle.',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-3xl font-bold text-ink">How it works</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-lg bg-white p-6 shadow-card">
              <p className="font-display text-2xl font-bold text-accent">{s.n}</p>
              <h3 className="mt-3 text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

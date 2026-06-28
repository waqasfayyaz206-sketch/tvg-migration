import type { Review } from '@/types';

// Verbatim client reviews — handoff brief Section 1.
const REVIEWS: Review[] = [
  {
    name: 'Mohamed Eman',
    text: 'They are very supportive — they helped me prepare my documents and I got my first Schengen visa with them.',
  },
  {
    name: 'Suresh',
    text: 'Thank you TVG Migration and Adam Vishal for helping me one-to-one with the end-to-end process. Very supportive, solution-oriented advising.',
  },
  {
    name: 'Ritish Khurana',
    text: 'I really enjoyed working with Rytham. I got my Canadian visa approved within 30 days. Thank you TVG Migration!',
  },
  {
    name: 'Sunny Singh',
    text: 'Thank you TVG and special thanks to Disha and team for their expertise and professionalism. HIGHLY RECOMMENDED.',
  },
  {
    name: 'Mo Ibra',
    text: 'I applied for my US visa through TVG. Thank you Disha and Moses for the quick replies and great assistance.',
  },
  {
    name: 'Basit Zaidi',
    text: 'One of the few genuine immigration consultants in Dubai. Highly recommended!',
  },
  {
    name: 'Eden Capellan',
    text: 'TVG Migration provided exceptional guidance and support throughout my immigration process. Highly recommended.',
  },
  {
    name: 'Saibaba Sadhu',
    text: 'Thank you so much for assisting me in getting my Switzerland visa. One of the best visa consultants in Dubai.',
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="bg-ink-2 text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-3xl font-bold">What clients say</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="rounded-lg bg-white/5 p-6">
              <div className="text-gold" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <blockquote className="mt-3 text-sm text-white/80">“{r.text}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold">{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

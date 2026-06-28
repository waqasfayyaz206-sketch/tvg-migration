import Image from 'next/image';
import Link from 'next/link';

// Full-screen cinematic hero — a Ken Burns slow-zoom crossfade slideshow of
// destinations behind the value proposition. Built video-ready: drop a
// <video> (poster + muted/autoplay/loop) in place of the slideshow when
// licensed destination footage is available.
const HERO_SLIDES: { src: string; place: string }[] = [
  { src: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920&q=80', place: 'Paris, France' },
  { src: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1920&q=80', place: 'Singapore' },
  { src: 'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?w=1920&q=80', place: 'Phi Phi, Thailand' },
  { src: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1920&q=80', place: 'Rome, Italy' },
  { src: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1920&q=80', place: 'Sydney, Australia' },
];

const CYCLE = HERO_SLIDES.length * 6; // seconds (6s per slide)

export function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[640px] w-full flex-col justify-center overflow-hidden">
      {/* Background slideshow */}
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        {HERO_SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className="tvg-hero-slide absolute inset-0"
            style={{ animationDelay: `${i * 6}s`, animationDuration: `${CYCLE}s` }}
          >
            <Image
              src={slide.src}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Legibility overlays */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/45 to-ink/85"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 text-center text-white">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest backdrop-blur">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-green" />
          Dubai&rsquo;s visa specialists
        </p>

        <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-[1.05] drop-shadow-sm md:text-7xl">
          Travel Made Simple.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
          One expert team takes your visa from first question to approval —
          paperwork, embassy appointments, and full submission across 40+
          countries. No queues. No guesswork.
        </p>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-white/80">
          <li>40+ countries</li>
          <li aria-hidden="true" className="text-white/30">·</li>
          <li>End-to-end filing</li>
          <li aria-hidden="true" className="text-white/30">·</li>
          <li className="text-gold">★ 4.9 rated by clients</li>
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/#countries"
            className="w-full rounded-md bg-accent px-7 py-3.5 font-semibold text-white shadow-lift transition-transform duration-200 hover:-translate-y-px hover:bg-accent-dark sm:w-auto"
          >
            Explore visas
          </Link>
          <Link
            href="/#contact"
            className="w-full rounded-md border border-white/40 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur transition-transform duration-200 hover:-translate-y-px hover:bg-white/15 sm:w-auto"
          >
            Talk to an expert
          </Link>
        </div>
      </div>

      {/* Current destination caption + scroll cue */}
      <div className="absolute bottom-6 left-0 right-0 z-10 flex items-center justify-center">
        <Link
          href="/#countries"
          className="group inline-flex flex-col items-center gap-1.5 text-xs uppercase tracking-widest text-white/60 transition hover:text-white"
        >
          Scroll to explore
          <span className="inline-block animate-bounce text-base leading-none">↓</span>
        </Link>
      </div>

      <style>{`
        @keyframes tvg-hero-kenburns {
          0%   { opacity: 0; transform: scale(1.12); }
          4%   { opacity: 1; }
          18%  { opacity: 1; }
          22%  { opacity: 0; transform: scale(1.2); }
          100% { opacity: 0; transform: scale(1.2); }
        }
        .tvg-hero-slide {
          opacity: 0;
          will-change: opacity, transform;
          animation-name: tvg-hero-kenburns;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .tvg-hero-slide { animation: none; opacity: 0; transform: none; }
          .tvg-hero-slide:first-child { opacity: 1; }
        }
      `}</style>
    </section>
  );
}

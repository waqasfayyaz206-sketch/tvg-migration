import Image from 'next/image';
import type { Country } from '@/types';
import { COUNTRIES } from '@/lib/countries';

function Tile({ country }: { country: Country }) {
  return (
    <div className="relative h-32 w-52 shrink-0 overflow-hidden rounded-xl border shadow-card sm:h-40 sm:w-64">
      <Image
        src={country.photo}
        alt={country.name}
        fill
        sizes="256px"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
      <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 text-white">
        <span className="text-base">{country.flag}</span>
        <span className="text-sm font-medium drop-shadow">{country.name}</span>
      </div>
    </div>
  );
}

// Auto-scrolling country imagery — two rows drifting in opposite directions.
// Pure CSS transform animation (GPU-composited); pauses for reduced-motion.
export function HeroMarquee() {
  const rowA = COUNTRIES;
  const rowB = [...COUNTRIES].reverse();

  return (
    <div className="tvg-fade relative w-full overflow-hidden py-2" aria-hidden="true">
      <div className="tvg-marquee tvg-marquee--left mb-3 flex w-max gap-3">
        {[...rowA, ...rowA].map((c, i) => (
          <Tile key={`a-${i}`} country={c} />
        ))}
      </div>
      <div className="tvg-marquee tvg-marquee--right flex w-max gap-3">
        {[...rowB, ...rowB].map((c, i) => (
          <Tile key={`b-${i}`} country={c} />
        ))}
      </div>

      <style>{`
        .tvg-fade {
          -webkit-mask-image: linear-gradient(to right, transparent, #000 7%, #000 93%, transparent);
          mask-image: linear-gradient(to right, transparent, #000 7%, #000 93%, transparent);
        }
        @keyframes tvg-marquee-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes tvg-marquee-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .tvg-marquee {
          animation-duration: 50s;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .tvg-marquee--left  { animation-name: tvg-marquee-left; }
        .tvg-marquee--right { animation-name: tvg-marquee-right; }
        @media (prefers-reduced-motion: reduce) {
          .tvg-marquee { animation: none; }
        }
      `}</style>
    </div>
  );
}

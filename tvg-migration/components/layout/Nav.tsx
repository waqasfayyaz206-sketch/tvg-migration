'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const PHONE = '+971 4 340 0153';

const LINKS = [
  { href: '/#countries', label: 'Visas' },
  { href: '/#how', label: 'How it works' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/#team', label: 'Team' },
];

// `overHero` makes the bar transparent (white text) while it sits over a
// full-screen dark hero, then turns solid as soon as the user scrolls.
export function Nav({ overHero = false }: { overHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overHero) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [overHero]);

  const transparent = overHero && !scrolled;

  return (
    <header
      className={
        'z-40 transition-colors duration-300 ' +
        // Over a full-screen hero the bar floats (fixed) so the image fills
        // the screen behind it; elsewhere it's a normal sticky header.
        (overHero ? 'fixed inset-x-0 top-0 ' : 'sticky top-0 ') +
        (transparent ? 'border-b border-transparent' : 'border-b bg-white/80 backdrop-blur')
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" aria-label="TVG Migration home" className="block">
          <Image
            src="/tvg-logo.png"
            alt="TVG Migration"
            width={660}
            height={270}
            priority
            // Logo art is black on transparent; flip it white over the dark hero.
            className={'h-8 w-auto transition ' + (transparent ? 'brightness-0 invert' : '')}
          />
        </Link>

        <nav
          className={
            'hidden items-center gap-8 text-sm transition-colors md:flex ' +
            (transparent ? 'text-white/80' : 'text-muted')
          }
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={transparent ? 'hover:text-white' : 'hover:text-ink'}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={`tel:${PHONE.replace(/\s/g, '')}`}
            className={
              'hidden text-sm transition-colors sm:block ' +
              (transparent ? 'text-white/80' : 'text-muted')
            }
          >
            {PHONE}
          </a>
          <Link
            href="/#contact"
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-transform duration-200 hover:-translate-y-px hover:bg-accent-dark"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}

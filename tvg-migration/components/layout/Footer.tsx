import Image from 'next/image';
import Link from 'next/link';

// Footer — single Dubai office (Business Bay) + phone.

const QUICK_LINKS = [
  { href: '/#countries', label: 'Visas' },
  { href: '/#how', label: 'How it works' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/#contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t bg-ink-2 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <Image
            src="/tvg-logo.png"
            alt="TVG Migration"
            width={660}
            height={270}
            // Logo art is black on transparent; flip it white for the dark footer.
            className="h-9 w-auto brightness-0 invert"
          />
          <p className="mt-3 text-sm text-white/60">Travel Made Simple.</p>
          <p className="mt-4 text-sm text-white/80">+971 4 340 0153</p>
          <p className="text-sm text-white/80">info@tvgmigration.com</p>
        </div>

        <div>
          <p className="text-sm font-semibold">Business Bay Office</p>
          <p className="mt-2 text-sm text-white/60">
            2404–2406 Westburry Office Towers, Marasi Drive, Dubai, UAE
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold">Quick links</p>
          <ul className="mt-2 space-y-1">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/60 transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} TVG Migration DMCC. All rights reserved.
      </div>
    </footer>
  );
}

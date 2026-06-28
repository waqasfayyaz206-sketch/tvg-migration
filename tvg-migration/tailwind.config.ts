import type { Config } from 'tailwindcss';

// Design tokens mirror the CSS custom properties defined in app/globals.css
// (handoff brief — Section 2: Design System).
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      // Hex literals (not CSS vars) so Tailwind's /opacity modifiers work —
      // e.g. bg-white/80, from-ink/70. Values mirror the tokens in globals.css.
      colors: {
        ink: '#0a0a0f',
        'ink-2': '#18181f',
        surface: '#f4f4f7',
        white: '#ffffff',
        muted: '#6b6b80',
        accent: {
          DEFAULT: '#4f63ff',
          dark: '#3347e0',
          bg: 'rgba(79,99,255,0.08)',
        },
        green: {
          DEFAULT: '#00c07a',
          bg: 'rgba(0,192,122,0.09)',
        },
        gold: '#f0a500',
      },
      borderColor: {
        DEFAULT: 'var(--clr-border)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        lift: 'var(--shadow-lift)',
        modal: 'var(--shadow-modal)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      transitionTimingFunction: {
        exit: 'cubic-bezier(0.16, 1, 0.3, 1)',
        smooth: 'cubic-bezier(0.45, 0, 0.55, 1)',
      },
    },
  },
  plugins: [],
};

export default config;

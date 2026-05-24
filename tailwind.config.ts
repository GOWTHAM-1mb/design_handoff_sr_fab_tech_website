import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'warm-white': '#F9F6F1',
        'matte-beige': '#E8E0D5',
        'beige-50': '#F4EFE6',
        'beige-200': '#DDD2C2',
        'beige-300': '#C9BBA8',
        charcoal: '#2C2C2C',
        forest: {
          DEFAULT: '#2D4A3E',
          300: '#5B7A6E',
          500: '#2D4A3E',
          700: '#213A30',
        },
        gold: {
          DEFAULT: '#C9A84C',
          300: '#DEC57F',
          700: '#A88A35',
        },
        ink: {
          20: '#C9C9C9',
          40: '#9A9A9A',
          60: '#6F6F6F',
        },
        line: '#E2DBD0',
        'line-strong': '#C9BFB0',
      },
      spacing: {
        's-1': '4px',
        's-2': '8px',
        's-3': '12px',
        's-4': '16px',
        's-5': '24px',
        's-6': '32px',
        's-7': '48px',
        's-8': '64px',
        's-9': '96px',
        's-10': '128px',
      },
      borderRadius: {
        'r-0': '0',
        'r-1': '2px',
        'r-2': '4px',
        'r-3': '8px',
        'r-full': '999px',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['var(--font-mono)', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'sh-1': '0 1px 2px rgba(44,44,44,0.04), 0 1px 1px rgba(44,44,44,0.03)',
        'sh-2': '0 4px 12px rgba(44,44,44,0.06), 0 1px 2px rgba(44,44,44,0.04)',
        'sh-3': '0 12px 32px rgba(44,44,44,0.10), 0 2px 4px rgba(44,44,44,0.04)',
      },
    },
  },
  plugins: [],
};

export default config;

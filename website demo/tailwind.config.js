/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0A0A',
        surface: '#FAFAFA',
        muted: '#525252',
        brand: {
          orange: '#F45310',
          gold: '#FDAA10',
          black: '#0A0A0A',
          soft: '#FFF5F0',
        },
      },
      fontFamily: {
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        xs: ['0.72rem', { lineHeight: '1.05rem' }],
        sm: ['0.825rem', { lineHeight: '1.3rem' }],
        base: ['0.925rem', { lineHeight: '1.5rem' }],
        lg: ['1.025rem', { lineHeight: '1.6rem' }],
        xl: ['1.125rem', { lineHeight: '1.65rem' }],
        '2xl': ['1.3rem', { lineHeight: '1.8rem' }],
        '3xl': ['1.6rem', { lineHeight: '2.05rem' }],
        '4xl': ['1.95rem', { lineHeight: '2.3rem' }],
        '5xl': ['2.45rem', { lineHeight: '1.12' }],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.025em',
        widest: '0.16em',
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(10, 10, 10, 0.08)',
        'card-hover': '0 20px 40px -12px rgba(244, 83, 16, 0.16)',
        'brand-glow': '0 12px 32px -6px rgba(244, 83, 16, 0.38)',
      },
    },
  },
  plugins: [],
};

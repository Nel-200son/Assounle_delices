/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        red: {
          primary: 'rgb(var(--red-primary) / <alpha-value>)',
          light: 'rgb(var(--red-light) / <alpha-value>)',
          dark: 'rgb(var(--red-dark) / <alpha-value>)',
        },
        cream: {
          light: 'rgb(var(--cream) / <alpha-value>)',
          DEFAULT: 'rgb(var(--cream-dark) / <alpha-value>)',
          dark: 'rgb(var(--cream-dark) / <alpha-value>)',
        },
        gold: {
          DEFAULT: 'rgb(var(--gold) / <alpha-value>)',
        },
        white: 'rgb(var(--white) / <alpha-value>)',
        'pure-white': '#FFFFFF',
        text: {
          dark: 'rgb(var(--text-dark) / <alpha-value>)',
          muted: 'rgb(var(--text-muted) / <alpha-value>)',
        }
      },
      fontFamily: {
        playfair: ['Playfair Display', 'Georgia', 'serif'],
        lato: ['Lato', 'Arial', 'sans-serif'],
        dancing: ['Dancing Script', 'cursive'],
      },
      animation: {
        'scroll-up-fast':   'scrollUp 20s linear infinite',
        'scroll-down-slow': 'scrollDown 28s linear infinite',
        'scroll-up-mid':    'scrollUp 24s linear infinite',
        'pulse-red':        'pulseRed 2s ease-in-out infinite',
        'float':            'float 6s ease-in-out infinite',
      },
      keyframes: {
        scrollUp: {
          from: { transform: 'translateY(0)' },
          to:   { transform: 'translateY(-50%)' },
        },
        scrollDown: {
          from: { transform: 'translateY(-50%)' },
          to:   { transform: 'translateY(0)' },
        },
        pulseRed: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(139, 0, 0, 0.4)' },
          '50%':      { boxShadow: '0 0 0 12px rgba(139, 0, 0, 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}

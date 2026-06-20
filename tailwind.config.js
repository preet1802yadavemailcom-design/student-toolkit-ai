/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#06070C',
          900: '#0B0E1A',
          800: '#10131F',
          700: '#141928',
          600: '#1B2236',
          500: '#262F47',
        },
        paper: {
          100: '#FAF9F6',
          200: '#F3F1EB',
          300: '#E9E6DC',
        },
        focusamber: {
          400: '#F7C463',
          500: '#F5B544',
          600: '#E09B2C',
        },
        focusteal: {
          400: '#5EEAD4',
          500: '#2DD4BF',
        },
        focusviolet: {
          400: '#A78BFA',
          500: '#8B5CF6',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'focus-orbit': 'radial-gradient(circle at 50% 50%, rgba(245,181,68,0.18) 0%, rgba(245,181,68,0) 60%)',
        'glow-amber': 'radial-gradient(circle, rgba(245,181,68,0.35) 0%, rgba(245,181,68,0) 70%)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.28)',
        'glass-light': '0 8px 32px 0 rgba(40, 35, 20, 0.10)',
        'amber-glow': '0 0 24px rgba(245, 181, 68, 0.35)',
      },
      keyframes: {
        'orbit-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%, 100%': { opacity: 0.5 },
          '50%': { opacity: 1 },
        },
      },
      animation: {
        'orbit-spin': 'orbit-spin 40s linear infinite',
        'fade-up': 'fade-up 0.5s ease-out forwards',
        'pulse-ring': 'pulse-ring 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

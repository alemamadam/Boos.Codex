/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0908',
          900: '#0f0d0b',
          850: '#15120f',
          800: '#1c1814',
          750: '#241f19',
          700: '#2e2820',
          600: '#3a3329',
          500: '#4a4135',
          400: '#5e5343',
        },
        parchment: {
          50: '#f5ecd7',
          100: '#ece0c2',
          200: '#dccfa3',
          300: '#c9b585',
          400: '#b39a6a',
          500: '#9a8052',
          600: '#7e6840',
        },
        bronze: {
          300: '#d4b078',
          400: '#c9a55c',
          500: '#b8923f',
          600: '#9a7833',
          700: '#7c6029',
          800: '#5e481f',
        },
        ember: {
          400: '#c2412e',
          500: '#a83320',
          600: '#8a2818',
        },
        blood: {
          500: '#7a1f1f',
          600: '#5e1717',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', 'serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        body: ['"EB Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        rune: '0.18em',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out both',
        'fade-in-up': 'fadeInUp 0.6s ease-out both',
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
        'ember-flicker': 'emberFlicker 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.9' },
        },
        emberFlicker: {
          '0%, 100%': { opacity: '0.85' },
          '45%': { opacity: '1' },
          '55%': { opacity: '0.7' },
        },
      },
      backgroundImage: {
        'vignette': 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.6) 100%)',
        'parchment-texture': 'repeating-linear-gradient(45deg, rgba(201,181,133,0.02) 0px, rgba(201,181,133,0.02) 1px, transparent 1px, transparent 3px)',
      },
    },
  },
  plugins: [],
};

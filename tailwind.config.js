/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        mono: ['SF Mono', 'Menlo', 'monospace'],
      },
      colors: {
        // Core
        bg: '#0b0b0f',
        surface: {
          DEFAULT: '#1c1c1e',
          2: '#252528',
          3: '#141416',
        },
        // Orange accent
        orange: {
          DEFAULT: '#FF6B00',
          light: '#FF8D00',
          dark: '#CC5500',
          muted: 'rgba(255,107,0,0.15)',
          glow: 'rgba(255,107,0,0.25)',
        },
        // Text
        ink: {
          DEFAULT: '#FAFAFA',
          2: 'rgba(255,255,255,0.6)',
          3: 'rgba(255,255,255,0.3)',
          4: 'rgba(255,255,255,0.12)',
        },
        // Divider
        divide: 'rgba(255,255,255,0.07)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      spacing: {
        safe: 'env(safe-area-inset-bottom, 16px)',
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.35s ease-out',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        'scale-in': 'scaleIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        'shimmer': 'shimmer 1.8s linear infinite',
        'count-up': 'countUp 1s cubic-bezier(0.16, 1, 0.3, 1)',
        'check': 'checkmark 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'bounce-sm': 'bounceSm 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          from: { transform: 'scale(0.95)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        bounceSm: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(0.94)' },
          '100%': { transform: 'scale(1)' },
        },
        checkmark: {
          '0%': { transform: 'scale(0) rotate(-10deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
      },
      boxShadow: {
        'orange-glow': '0 0 40px rgba(255,107,0,0.18)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'nav': '0 -1px 0 rgba(255,255,255,0.05), 0 8px 32px rgba(0,0,0,0.6)',
      },
      backgroundImage: {
        'orange-gradient': 'linear-gradient(160deg, #FF6B00 0%, #FF9500 100%)',
        'orange-gradient-dark': 'linear-gradient(160deg, #CC5500 0%, #E07000 100%)',
        'card-gradient': 'linear-gradient(160deg, #252528 0%, #1c1c1e 100%)',
      },
    },
  },
  plugins: [],
};

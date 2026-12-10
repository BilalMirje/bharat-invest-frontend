/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#f4f6fa',
          100: '#e8edf5',
          200: '#cdd9ea',
          300: '#a2bad6',
          400: '#7095bd',
          500: '#4d76a4',
          600: '#3c5e89',
          700: '#324c6f',
          800: '#2d405c',
          900: '#0d1b2e',
          950: '#070f1d',
        },
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#2f7dfc',
          600: '#1e62e8',
          700: '#1a4dc4',
          800: '#1c409e',
          900: '#1c3a7d',
          950: '#152749',
        },
        accent: {
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
        },
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(13, 27, 46, 0.05), 0 1px 3px 0 rgba(13, 27, 46, 0.08)',
        'card-hover': '0 4px 12px -2px rgba(13, 27, 46, 0.1), 0 2px 6px -2px rgba(13, 27, 46, 0.08)',
        glow: '0 0 40px -8px rgba(47, 125, 252, 0.4)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out both',
        'fade-in-up': 'fadeInUp 0.5s ease-out both',
        'slide-in': 'slideIn 0.3s ease-out both',
        shimmer: 'shimmer 1.6s linear infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-12px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' },
        },
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-system', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        forest: { 500: '#2e6b4f', 600: '#1f5138', 700: '#173e2b', 800: '#102e20', 900: '#0a2015' },
        brass: { 300: '#e3c98a', 400: '#d4af5f', 500: '#c19a3f', 600: '#a37f2c' },
        ivory: '#faf7f0',
        sand: '#f1eadd',
      },
      boxShadow: {
        soft: '0 24px 60px -24px rgba(16, 46, 32, 0.25)',
        card: '0 10px 30px -12px rgba(16, 46, 32, 0.18)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-system', 'system-ui', 'sans-serif'], display: ['Sora', 'Inter', 'sans-serif'] },
      colors: { navy: { 700: '#1c2f57', 800: '#101f3f', 900: '#081226', 950: '#050b1a' }, aurora: { violet: '#7c5cff', cyan: '#22d3ee', mint: '#34d399' } },
      boxShadow: {
        soft: '0 20px 50px -20px rgba(11, 27, 58, 0.25)',
        card: '0 10px 35px -12px rgba(11, 27, 58, 0.18)',
      },
      animation: {
        'fade-up': 'fadeUp .7s ease both',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: { from: { opacity: 0, transform: 'translateY(16px)' },
                  to: { opacity: 1, transform: 'translateY(0)' } },
        float: { '0%,100%': { transform: 'translateY(0)' },
                 '50%': { transform: 'translateY(-10px)' } },
      },
    },
  },
  plugins: [],
};

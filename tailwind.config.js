/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { navy: '#121212', ink: '#141414', card: '#232323', dark: '#1c1c1c', graphite: '#232323', accent: '#FF6B00', 'accent-dark': '#E05F00', mist: '#F5F6F8' },
      fontFamily: { display: ['Montserrat', 'system-ui', 'sans-serif'], sans: ['Manrope', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 12px 32px -14px rgba(16,24,39,.28)', glow: '0 10px 34px -6px rgba(255,107,0,.55)' }
    }
  },
  plugins: []
}

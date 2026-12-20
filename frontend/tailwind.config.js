/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        netflix: {
          red: '#E50914',
          redHover: '#B20710',
          black: '#141414',
          darker: '#0B0B0B',
          card: '#181818',
          surface: '#232323',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
      },
      backgroundImage: {
        'hero-vignette':
          'linear-gradient(to top, #141414 0%, rgba(20,20,20,0.6) 28%, rgba(20,20,20,0.15) 65%, rgba(20,20,20,0.7) 100%)',
        'hero-side':
          'linear-gradient(to right, rgba(20,20,20,0.92) 0%, rgba(20,20,20,0.55) 45%, rgba(20,20,20,0) 100%)',
      },
    },
  },
  plugins: [],
};

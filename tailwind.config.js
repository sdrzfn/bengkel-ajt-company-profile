/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ajt: {
          white: '#FFFFFF',
          surface: '#F8FAFC',
          skyLight: '#EAF2F8',
          skyMid: '#D9E6F2',
          steel: '#4A7C9E',
          navy: '#0B2239',
          navyHover: '#133353',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
};

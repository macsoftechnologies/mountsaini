/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        church: {
          navy: {
            DEFAULT: '#0A192F',
            50: '#F0F4F8',
            100: '#D9E2EC',
            200: '#BCCCDC',
            300: '#9FB3C8',
            400: '#829AB1',
            500: '#627D98',
            600: '#486581',
            700: '#334E68',
            800: '#1E3652',
            900: '#0F233A',
            950: '#071321',
          },
          gold: {
            DEFAULT: '#D4AF37',
            50: '#FCF9EE',
            100: '#F7F0D4',
            200: '#EFE1A9',
            300: '#E6D07E',
            400: '#DEC053',
            500: '#D4AF37',
            600: '#B59223',
            700: '#8A6E18',
            800: '#5F4B0E',
            900: '#342906',
          },
          slate: {
            DEFAULT: '#1D3131',
            muted: '#3F6B6C',
            dark: '#142222',
            light: '#2E4C4D',
          },
          cream: {
            DEFAULT: '#FDFBF7',
            soft: '#F8F5EE',
            warm: '#F2ECE1',
            card: '#FFFFFF',
          },
          text: {
            main: '#0F172A',
            muted: '#475569',
            light: '#94A3B8',
          }
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(10, 25, 47, 0.06)',
        'elevated': '0 10px 30px -5px rgba(10, 25, 47, 0.1), 0 4px 12px -2px rgba(10, 25, 47, 0.04)',
        'gold': '0 4px 20px -2px rgba(212, 175, 55, 0.3)',
      },
      borderRadius: {
        'church': '18px',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#12100E',
          surface: '#1C1916',
        },
        border: {
          subtle: '#2E2924',
        },
        text: {
          primary: '#F5F1EB',
          secondary: '#A89F94',
        },
        accent: {
          gold: '#F4B41A',
          honey: '#FFC83B',
          paprika: '#C84B31',
        }
      },
      fontFamily: {
        pacifico: ['Pacifico', 'cursive'],
        caveat: ['Caveat', 'cursive'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tierra-principal': '#8b4513',
        'tierra-secundario': '#d2691e',
        'verde-principal': '#2d5016',
        'verde-secundario': '#4a7c32',
        'beige-claro': '#f5f5dc',
        'beige-oscuro': '#e8dcc4',
      },
      fontFamily: {
        sans: ['Inter', 'Lato', 'Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}


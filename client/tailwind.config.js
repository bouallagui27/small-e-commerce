/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bloom-pink': '#FFD1DC',
        'bloom-blue': '#89CFF0',
      },
    },
  },
  plugins: [],
}
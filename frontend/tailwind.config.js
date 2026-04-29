/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1e40af', // Deep Blue
        secondary: '#fbbf24', // Gold
        accent: '#ffffff', // White
      },
    },
  },
  plugins: [],
}
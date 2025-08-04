/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.tsx',
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        classical: {
          brown: '#8B4513',
          maroon: '#800000',
          'light-brown': '#CD853F',
        },
      },
    },
  },
  plugins: [],
}

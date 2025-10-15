/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'pixel': ['Press Start 2P', 'monospace'],
      },
      colors: {
        'race-red': '#ff4444',
        'race-blue': '#4444ff',
        'race-black': '#1f1f1f',
        'race-gray': '#3a3a3a',
      }
    },
  },
  plugins: [],
}


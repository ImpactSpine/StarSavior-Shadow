/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ssr: '#FFB800',
        sr: '#B75CFF',
        r: '#4A90E2',
        fire: '#FF6B6B',
        water: '#4ECDC4',
        earth: '#95E1D3',
        wind: '#A8E6CF',
        light: '#FFD93D',
        dark: '#6C5CE7',
      }
    },
  },
  plugins: [],
}

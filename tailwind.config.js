/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mamlaka: {
          black: '#000000',
          blue: '#3d4fd4',
          violet: '#7b2d9e',
          purple: '#5b2c83',
          hero: '#4b287c',
          dark: '#1a0b2e',
          soft: '#eee7f7',
          magenta: '#e0389e',
          mint: '#c7f1df',
        },
      },
    },
  },
  plugins: [],
};

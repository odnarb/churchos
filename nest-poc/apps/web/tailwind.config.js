/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        clay: '#e6ded4',
        ink: '#172126',
        mint: '#73f2cb',
        ember: '#f06f4f',
      },
    },
  },
  plugins: [],
}


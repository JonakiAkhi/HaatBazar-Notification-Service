/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF6EE',
        ink: '#241C14',
        terracotta: {
          DEFAULT: '#C1572B',
          dark: '#9C4520',
          light: '#E2845A',
        },
        marigold: '#E8A33D',
        sage: '#5B6E54',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

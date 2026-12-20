/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: '#0b0b0b',
        panel: '#191919',
        panel2: '#232323',
        hairline: '#303030',
        ink: '#efefef',
        inksec: '#9c9c9c',
      },
    },
  },
  plugins: [],
};

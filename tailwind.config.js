/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#292920',
        paper: '#f7f3e9',
        field: '#d94b3d',
      },
    },
  },
  plugins: [],
}

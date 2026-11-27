/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans SC"', '"Microsoft YaHei"', 'system-ui', 'sans-serif'],
        display: ['"Noto Serif SC"', '"Songti SC"', 'serif'],
      },
      colors: {
        ink: '#12233f',
        paper: '#f6f7fb',
        brand: {
          50: '#eef4ff', 100: '#dfe9ff', 200: '#bdd1ff', 300: '#8cafff',
          400: '#5882fa', 500: '#315de8', 600: '#2145c7', 700: '#1d399f',
          800: '#1c337d', 900: '#1b2f63',
        },
      },
      boxShadow: {
        soft: '0 8px 30px rgba(25, 45, 85, .06)',
        card: '0 18px 50px rgba(25, 45, 85, .09)',
      },
    },
  },
  plugins: [],
};

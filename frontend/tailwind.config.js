/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1C1F1B',
        paper: '#F5F4EF',
        moss: '#4B6355',
        rust: '#B5502D',
        slate: '#6B7280',
        gold: '#C9A227',
        line: '#DEDBD1'
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace']
      }
    }
  },
  plugins: []
};

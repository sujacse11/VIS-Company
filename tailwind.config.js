/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'vis-beige': '#FDF8F4',
        'vis-purple': '#8A3FFC',
        'vis-orange': '#FF7D06',
        'vis-text': '#1A1A1A',
        'vis-muted': '#666666',
      },
      backgroundImage: {
        'vis-gradient': 'linear-gradient(135deg, #8A3FFC 0%, #FF7D06 100%)',
      },
      borderRadius: {
        '2xl': '1.5rem',
        '3xl': '2rem',
      }
    },
  },
  plugins: [],
}

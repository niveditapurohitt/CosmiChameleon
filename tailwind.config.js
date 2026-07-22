/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-blue': '#00d4ff',
        'neon-green': '#00ff88',
        'neon-purple': '#9d00ff',
        'bg-deep': '#050505',
      },
      backgroundImage: {
        'glass-gradient': 'radial-gradient(circle at center, rgba(10, 10, 10, 0.4) 0%, rgba(5, 5, 5, 0.92) 100%)',
      },
      backdropBlur: {
        '24': '24px',
        '40': '40px',
      },
    },
  },
  plugins: [],
}

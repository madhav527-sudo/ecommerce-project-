/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        charcoal: '#1a1a1a',
        divider: '#eeeeee',
        page: '#ffffff',
        surface: '#f8f9fa',
        madcart: {
          blue: '#2563eb',
          cyan: '#e8f4fc',
          green: '#16a34a',
        },
      },
      boxShadow: {
        sticky: '0 -2px 12px rgba(0,0,0,0.08)',
        header: '0 2px 12px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
};

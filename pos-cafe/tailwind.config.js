/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#7C3AED',
        'primary-light': '#7C3AED',
        'primary-dark': '#4C1D95',
        sidebar: '#0F0A2E',
        'sidebar-hover': '#1a1145',
        accent: '#8B5CF6',
        success: '#10B981',
        warning: '#ff9c45',
        danger: '#EF4444',
        info: '#3B82F6',
        text : '#51548c',
        placeholder:'#6251a1'
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

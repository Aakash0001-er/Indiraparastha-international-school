/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        schoolBlue: {
          DEFAULT: '#1E40AF', // Deep blue
          light: '#3B82F6',
          dark: '#1E3A8A',
        },
        schoolCoral: {
          DEFAULT: '#F97316', // Coral/orange
          light: '#FB923C',
          dark: '#EA580C',
        },
        schoolTeal: {
          DEFAULT: '#0D9488', // Teal
          light: '#14B8A6',
          dark: '#0F766E',
        },
        schoolYellow: {
          DEFAULT: '#F59E0B', // Warm Yellow
          light: '#FBBF24',
          dark: '#D97706',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/index.tsx',
    './src/{components,context,pages,utils}/**/*.{js,jsx,ts,tsx}',
    './src/frontend/{components,context,pages}/**/*.{js,jsx,ts,tsx}',
    './src/frontend/{App,AppRouter,index}.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Color Palette
        primary: '#D4AF37',     // Gold
        secondary: '#2C1810',   // Deep burgundy
        accent: '#F5E6A3',      // Cream gold
        dark: '#1A1A1A',        // Rich black
        luxury: {
          gold: '#D4AF37',
          'gold-light': '#F5E6A3',
          'gold-dark': '#B8860B',
          burgundy: '#2C1810',
          'burgundy-light': '#5D2A1E',
          black: '#1A1A1A',
          'black-light': '#2A2A2A',
          cream: '#F8F4E3',
          silver: '#C0C0C0',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        heading: ['Playfair Display', 'serif'],
        luxury: ['Cinzel', 'serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px rgba(0, 0, 0, 0.3)',
        'luxury-lg': '0 35px 60px rgba(0, 0, 0, 0.4)',
        'gold': '0 0 20px rgba(212, 175, 55, 0.3)',
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #2C1810 0%, #1A1A1A 50%, #2C1810 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F5E6A3 50%, #D4AF37 100%)',
        'metallic': 'linear-gradient(45deg, #C0C0C0 0%, #FFFFFF 50%, #C0C0C0 100%)',
      },
      animation: {
        'luxury-pulse': 'luxuryPulse 2s ease-in-out infinite',
        'gold-shimmer': 'goldShimmer 3s ease-in-out infinite',
      },
      keyframes: {
        luxuryPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(212, 175, 55, 0.6)' },
        },
        goldShimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}

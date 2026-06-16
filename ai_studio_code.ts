import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0E4B8B', // Scientific Blue - Authority, Trust
        secondary: '#14B8A6', // Teal - Innovation, Action
        background: '#FFFFFF', // Pure White - Clinical purity
        surface: '#F5F7FA', // Light Gray - Subtle sectioning
        dark: '#1F2937', // Text - Readability
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(14, 75, 139, 0.08)',
        'premium-hover': '0 10px 30px -4px rgba(20, 184, 166, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      }
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
export default config
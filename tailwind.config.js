/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 12%, 8%)',
        text: 'hsl(0, 0%, 98%)',
        accent: 'hsl(330, 100%, 65%)',
        border: 'hsl(240, 8%, 20%)',
        primary: 'hsl(270, 85%, 60%)',
        success: 'hsl(142, 76%, 45%)',
        surface: 'hsl(240, 10%, 12%)',
        textMuted: 'hsl(0, 0%, 65%)',
      },
      borderRadius: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
      },
      boxShadow: {
        'card': '0 8px 32px hsla(270, 85%, 10%, 0.4)',
        'glow': '0 0 24px hsla(330, 100%, 65%, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
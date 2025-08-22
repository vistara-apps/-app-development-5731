/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(225, 15%, 95%)',
        text: 'hsl(220, 30%, 20%)',
        muted: 'hsl(220, 10%, 60%)',
        accent: 'hsl(140, 70%, 45%)',
        primary: 'hsl(220, 70%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        border: 'hsl(220, 13%, 91%)',
        input: 'hsl(220, 13%, 91%)',
        ring: 'hsl(220, 70%, 50%)',
        foreground: 'hsl(220, 30%, 20%)',
        background: 'hsl(225, 15%, 95%)',
        destructive: {
          DEFAULT: 'hsl(0, 84%, 60%)',
          foreground: 'hsl(0, 0%, 98%)',
        },
        muted: {
          DEFAULT: 'hsl(220, 14%, 96%)',
          foreground: 'hsl(220, 10%, 60%)',
        },
        popover: {
          DEFAULT: 'hsl(0, 0%, 100%)',
          foreground: 'hsl(220, 30%, 20%)',
        },
        card: {
          DEFAULT: 'hsl(0, 0%, 100%)',
          foreground: 'hsl(220, 30%, 20%)',
        },
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 2px 12px hsla(220, 30%, 5%, 0.1)',
        'dropdown': '0 6px 16px hsla(220, 30%, 5%, 0.16)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
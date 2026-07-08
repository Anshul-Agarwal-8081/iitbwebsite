/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Orbitron', 'Syne', 'sans-serif'],
        mono: ['Orbitron', 'Space Grotesk', 'monospace'],
        sans: ['Inter', 'Space Grotesk', 'sans-serif'],
        body: ['Inter', 'Space Grotesk', 'sans-serif'],
      },
      colors: {
        nexus: {
          cyan: '#00f3ff',
          purple: '#8b00ff',
          pink: '#ff007f',
          green: '#00ffaa',
          dark: '#020205',
          navy: '#060612',
        }
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'orbit': 'orbit 8s linear infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 10px #00f3ff, 0 0 20px #00f3ff22' },
          '50%': { boxShadow: '0 0 20px #00f3ff, 0 0 40px #00f3ff44' },
        },
        'orbit': {
          '0%': { transform: 'rotate(0deg) translateX(60px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(60px) rotate(-360deg)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      backdropBlur: {
        '2xl': '40px',
        '3xl': '60px',
      }
    },
  },
  plugins: [],
}

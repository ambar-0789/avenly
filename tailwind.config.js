/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        game: {
          primary: "#f08080",
          secondary: "#e86868",
          accent: "#d45555",
          background: "#fce9e9",
          surface: "rgba(240, 128, 128, 0.12)",
        }
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #f08080, 0 0 10px #f08080' },
          '100%': { boxShadow: '0 0 20px #f08080, 0 0 40px #f08080' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}

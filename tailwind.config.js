/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          lavender: "#E8D5F5",
          aloe: "#D4F1F9",
          peach: "#FFD8C0",
          sage: "#C8E6C9",
          ivory: "#FAF8F5",
          obsidian: "#0D0D12",
        },
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "3rem",
      },
      animation: {
        'magnetic': 'magnetic 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
      },
      keyframes: {
        magnetic: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(var(--x), var(--y))' },
        }
      }
    },
  },
  plugins: [],
}

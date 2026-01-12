/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <--- IMPORTANT: This pattern must match your files
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      colors: {
        ios: {
          bg: "#F5F5F7",
          blue: "#0071E3",
          dark: "#1D1D1F",
          gray: "#86868B",
          card: "rgba(255, 255, 255, 0.72)",
        }
      },
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#D8E1F0",
        surface: "#EFF3F9",
        ink: "#0B1220",
        accent: "#1D4ED8",
        accentMuted: "#D1DDFA",
        success: "#2FBF71",
        border: "#B8C5D8",
      },
      fontFamily: {
        sans: ["Sora", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Sora", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(15, 23, 42, 0.06)",
      },
      borderRadius: {
        xl: "18px",
      },
    },
  },
  plugins: [],
}

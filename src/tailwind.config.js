/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  darkMode: "class", // enables dark mode toggle
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1", // main brand color
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
        },
        sidebar: "#0f172a",
        surface: {
          light: "#ffffff",
          dark: "#0b1220",
        },
        text: {
          DEFAULT: "#0f172a",
          muted: "#475569",
          invert: "#ffffff",
        },
        border: "#e2e8f0",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 3px rgba(16,24,40,0.08), 0 1px 2px rgba(16,24,40,0.06)",
        crisp: "0 2px 8px rgba(16,24,40,0.12)",
      },
      borderRadius: {
        xl: "1rem",
      },
      spacing: {
        18: "4.5rem",
      },
    },
  },
  plugins: [],
};

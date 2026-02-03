/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "var(--canvas)",
        card: "var(--card)",
        accent: "var(--accent)",
        accent2: "var(--accent2)",
        muted: "var(--muted)"
      },
      boxShadow: {
        glow: "0 0 30px var(--glow)"
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top left, rgba(124, 92, 255, 0.35), transparent 55%), radial-gradient(circle at bottom right, rgba(34, 211, 238, 0.25), transparent 50%)"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};


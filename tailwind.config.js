/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#FFFFFF",
        coal: "#F3F7FC",
        steel: "#D5E3F2",
        glow: "#0B63CE",
        "glow-2": "#3B8BFF",
        spark: "#1FA855",
        volt: "#0B63CE",
        light: "#0E2A4A",
        muted: "#5A6B7D",
        ink: "#0B1F38",
      },
      fontFamily: {
        sans: ["Inter", "Cairo", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Cairo", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "20px",
      },
      boxShadow: {
        card: "0 18px 40px -24px rgba(14, 42, 74, 0.28)",
        glow: "0 14px 36px -14px rgba(11, 99, 206, 0.45)",
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};

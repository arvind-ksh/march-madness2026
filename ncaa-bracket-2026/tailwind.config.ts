/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        court: {
          950: "#020409",
          900: "#050C18",
          800: "#091222",
          700: "#0E1C33",
          600: "#152540",
          500: "#1E3358",
        },
        blaze: {
          400: "#FB923C",
          500: "#F97316",
          600: "#EA6C0C",
        },
        upset: "#EF4444",
        chalk: "#F8FAFC",
        muted: "#94A3B8",
      },
      fontFamily: {
        display: ["'Bebas Neue'", "sans-serif"],
        mono: ["'Space Mono'", "monospace"],
        body: ["'Outfit'", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.4s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#F6F2E7",
        parchment2: "#EFE8D6",
        ink: "#17211D",
        teal: {
          50: "#EAF2EF",
          100: "#CFE3DD",
          400: "#1C6E63",
          600: "#0F5A50",
          700: "#0B4F4A",
          800: "#093F3B",
          900: "#062A27",
        },
        gold: {
          200: "#EAD9A0",
          400: "#D6B25C",
          500: "#C9962C",
          600: "#A97A1E",
        },
        brick: {
          500: "#A6472E",
          600: "#8B3924",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-work-sans)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(9,63,59,0.08) 1px, transparent 0)",
      },
      boxShadow: {
        plaque: "0 1px 0 rgba(201,150,44,0.5), 0 12px 30px -12px rgba(6,42,39,0.45)",
      },
    },
  },
  plugins: [],
};

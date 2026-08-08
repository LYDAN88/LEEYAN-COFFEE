import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm coffee-export palette (Trust & Authority, warmed up)
        espresso: {
          DEFAULT: "#2A1C12",
          950: "#1A1009",
          900: "#2A1C12",
          800: "#3A2718",
          700: "#4A3220",
        },
        mocha: {
          DEFAULT: "#6B4A2E",
          400: "#8A6440",
          300: "#A88A6A",
        },
        caramel: {
          DEFAULT: "#C0873E",
          light: "#D9A860",
          dark: "#A06E2C",
        },
        cream: {
          DEFAULT: "#FAF6EF",
          100: "#FBF8F2",
          200: "#F3EBDD",
          300: "#E9DCC7",
        },
        forest: {
          DEFAULT: "#3F5A3A",
          light: "#557A4E",
        },
        ink: "#1E1712",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(42, 28, 18, 0.18)",
        cardHover: "0 20px 45px -15px rgba(42, 28, 18, 0.28)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        kenburns: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.7s ease-out both",
        kenburns: "kenburns 18s ease-out infinite alternate",
      },
    },
  },
  plugins: [],
};

export default config;

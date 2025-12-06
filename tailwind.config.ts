import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#667eea",
          dark: "#5568d3",
        },
        secondary: {
          DEFAULT: "#764ba2",
          dark: "#653a8f",
        },
        accent: {
          DEFAULT: "#f093fb",
          dark: "#e085eb",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-soft-purple": "linear-gradient(135deg, #c7b2f7 0%, #b3a1f0 100%)",
        "gradient-soft-blue": "linear-gradient(135deg, #a8d5e2 0%, #8bc5d1 100%)",
        "gradient-soft-pink": "linear-gradient(135deg, #f5c2e7 0%, #f0b5dd 100%)",
        "gradient-soft-cyan": "linear-gradient(135deg, #b4e0e5 0%, #9fd1d7 100%)",
        "gradient-soft-lavender": "linear-gradient(135deg, #d4c5f9 0%, #c4b1f0 100%)",
      },
      boxShadow: {
        "glass": "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
        "glass-soft": "0 4px 20px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.05)",
        "soft-purple": "0 4px 20px rgba(199, 178, 247, 0.2)",
        "soft-blue": "0 4px 20px rgba(168, 213, 226, 0.2)",
        "soft-pink": "0 4px 20px rgba(245, 194, 231, 0.2)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "slide-up": "slideUp 0.5s ease-out",
        "fade-in": "fadeIn 0.5s ease-out",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": { opacity: "0.5" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;


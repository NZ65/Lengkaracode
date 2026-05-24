import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          50: "#F8FAFF",
          100: "#EEF3FF",
          200: "#E1E8FF",
          300: "#C7D2FE",
          400: "#A5B4FC",
          500: "#5B5FEF",
          600: "#4F46E5",
          700: "#4338CA",
          800: "#312E81",
          900: "#22184D",
          950: "#120B2F",
        },
        accent: {
          blue: "#38BDF8",
          purple: "#8B5CF6",
          pink: "#F9A8D4",
          mint: "#99F6E4",
          lemon: "#FDE68A",
        },
      },
      boxShadow: {
        soft: "0 24px 70px rgba(80, 92, 140, 0.14)",
        floating: "0 18px 45px rgba(91, 95, 239, 0.18)",
        glow: "0 0 45px rgba(91, 95, 239, 0.22)",
      },
      borderRadius: {
        app: "2rem",
      },
    },
  },
  plugins: [],
};

export default config;

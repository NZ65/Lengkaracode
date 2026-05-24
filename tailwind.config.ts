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
        "glow-lg": "0 0 80px rgba(91, 95, 239, 0.3)",
        "card-hover": "0 32px 80px rgba(91, 95, 239, 0.2)",
      },
      borderRadius: {
        app: "2rem",
      },
      animation: {
        "gradient": "gradient-shift 6s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "float-fast": "float 4s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        "shimmer": "shimmer 2.5s ease-in-out infinite",
        "spin-slow": "spin-slow 20s linear infinite",
        "bounce-soft": "bounce-soft 3s ease-in-out infinite",
        "morph": "morph 8s ease-in-out infinite",
        "slide-in-up": "slide-in-up 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
        "fade-in-blur": "fade-in-blur 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "mesh-gradient": "radial-gradient(at 40% 20%, hsla(240, 100%, 74%, 0.2) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189, 100%, 56%, 0.15) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(295, 95%, 78%, 0.12) 0px, transparent 50%)",
      },
    },
  },
  plugins: [],
};

export default config;

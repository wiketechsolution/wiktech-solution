/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07070B",
          900: "#0A0A0F",
          800: "#111118",
          700: "#181822",
          600: "#22222E",
          500: "#2E2E3D",
        },
        accent: {
          DEFAULT: "#6E5CFF",
          50: "#F1EFFF",
          100: "#E4E0FF",
          200: "#C9C1FF",
          300: "#AEA1FF",
          400: "#8E7DFF",
          500: "#6E5CFF",
          600: "#5641E0",
          700: "#4230B3",
        },
        mint: {
          DEFAULT: "#38F2B0",
          400: "#5FF6C1",
          500: "#38F2B0",
          600: "#1FD494",
        },
        rose: {
          DEFAULT: "#FB6F92",
          300: "#FC93AC",
          400: "#FB6F92",
          500: "#F2426B",
        },
        sky: {
          DEFAULT: "#38BDF8",
          300: "#7DD3FC",
          400: "#38BDF8",
          500: "#0EA5E9",
        },
        amber: {
          DEFAULT: "#FBBF24",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F59E0B",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(7,7,11,1)), linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(600px circle at var(--x,50%) var(--y,50%), rgba(110,92,255,0.15), transparent 40%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(110,92,255,0.15), 0 8px 40px -8px rgba(110,92,255,0.35)",
        card: "0 4px 24px -4px rgba(0,0,0,0.4)",
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse-slow 3s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
      maxWidth: {
        "8xl": "90rem",
      },
    },
  },
  plugins: [],
};

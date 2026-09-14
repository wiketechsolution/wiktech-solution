/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        /* WikTech brand tokens — defined as RGB channels in index.css so these
           stay composable with Tailwind's opacity modifiers. */
        primary: {
          DEFAULT: "rgb(var(--color-primary) / <alpha-value>)",
          hover: "rgb(var(--color-primary-hover) / <alpha-value>)",
          strong: "rgb(var(--color-primary-strong) / <alpha-value>)",
          soft: "rgb(var(--color-primary-soft) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "rgb(var(--color-secondary) / <alpha-value>)",
          hover: "rgb(var(--color-secondary-hover) / <alpha-value>)",
          soft: "rgb(var(--color-secondary-soft) / <alpha-value>)",
        },
        navy: {
          DEFAULT: "rgb(var(--color-dark) / <alpha-value>)",
          2: "rgb(var(--color-dark-2) / <alpha-value>)",
        },
        heading: "rgb(var(--color-heading) / <alpha-value>)",
        body: "rgb(var(--color-text) / <alpha-value>)",
        subtle: "rgb(var(--color-muted) / <alpha-value>)",
        line: "rgb(var(--color-border) / <alpha-value>)",
        ondark: "rgb(var(--color-on-dark-muted) / <alpha-value>)",
        ink: {
          950: "#050505",
          900: "#0A0A0A",
          800: "#121212",
          700: "#1C1C1C",
          600: "#262626",
          500: "#333333",
        },
        // One accent for the whole site: #6366F1 primary, #4F46E5 hover.
        accent: {
          DEFAULT: "#6366F1",
          50: "#EEF2FF",
          100: "#E0E7FF",
          200: "#C7D2FE",
          300: "#A5B4FC",
          400: "#818CF8",
          500: "#6366F1",
          600: "#4F46E5",
          700: "#4338CA",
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
        display: ["Sora", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(5,5,5,1)), linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(600px circle at var(--x,50%) var(--y,50%), rgba(109,180,184,0.18), transparent 40%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(109,180,184,0.25), 0 8px 40px -8px rgba(109,180,184,0.45)",
        card: "0 10px 34px -12px rgba(0,0,0,0.55)",
      },
      animation: {
        "blob-a": "blob-a 22s ease-in-out infinite",
        "blob-b": "blob-b 26s ease-in-out infinite",
        "blob-c": "blob-c 19s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse-slow 3s ease-in-out infinite",
      },
      keyframes: {
        "blob-a": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(40px, -50px, 0) scale(1.12)" },
        },
        "blob-b": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(-46px, 34px, 0) scale(0.92)" },
        },
        "blob-c": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(28px, 40px, 0) scale(1.08)" },
        },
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

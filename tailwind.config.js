/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#00916A",
          dark: "#00795D",
          light: "#E6F6F0",
        },
        /** 取自 Logo 金色描边，用于推荐标签等点缀 */
        accent: {
          DEFAULT: "#C79A3C",
          dark: "#8A6420",
          light: "#FBF3DF",
        },
        ink: {
          DEFAULT: "#111827",
          body: "#475569",
          muted: "#94A3B8",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F8FAFC",
        },
        line: "#E5E7EB",
        success: "#16A34A",
      },
      fontFamily: {
        sans: [
          "Inter",
          "PingFang SC",
          "Microsoft YaHei",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      maxWidth: {
        content: "1280px",
      },
      borderRadius: {
        card: "16px",
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(17, 24, 39, 0.04), 0 8px 24px -12px rgba(17, 24, 39, 0.10)",
        "card-hover":
          "0 2px 4px 0 rgba(17, 24, 39, 0.05), 0 18px 40px -18px rgba(0, 145, 106, 0.24)",
        float: "0 24px 60px -24px rgba(17, 24, 39, 0.28)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.97)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.3s ease-out both",
        "scale-in": "scale-in 0.25s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

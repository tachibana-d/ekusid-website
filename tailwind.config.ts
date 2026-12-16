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
        navy: {
          DEFAULT: "#0F2747",
          light: "#1a3a6b",
          deep: "#081426",
        },
        emerald: {
          DEFAULT: "#12B886",
          light: "#0ca678",
        },
        "text-primary": "#222222",
        "text-gray": "#6B7280",
        "border-base": "#E5E7EB",
        "bg-light": "#F9FAFB",
      },
      fontFamily: {
        sans: ["var(--font-noto)", "var(--font-inter)", "sans-serif"],
        display: ["var(--font-inter)", "var(--font-noto)", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      borderRadius: {
        card: "16px",
        btn: "12px",
      },
      boxShadow: {
        card: "0 4px 24px rgba(15, 39, 71, 0.08)",
        "card-hover": "0 8px 40px rgba(15, 39, 71, 0.14)",
        btn: "0 2px 8px rgba(15, 39, 71, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;

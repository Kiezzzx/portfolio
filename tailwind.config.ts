import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          glow: "var(--primary-glow)",
        },
        accent: "var(--accent)",
        card: "var(--card)",
      },
      boxShadow: {
        "glass-surface": "0 10px 30px rgba(0, 0, 0, 0.05)",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { boxShadow: "0 0 5px 0 var(--primary-glow)" },
          "50%": { boxShadow: "0 0 20px 5px var(--primary-glow)" },
        },
      },
      animation: {
        breathe: "breathe 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;

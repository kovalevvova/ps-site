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
        navy: "#1a1a2e",
        "navy-dark": "#141424",
        accent: "#e94560",
        "accent-dark": "#c9314b",
        mist: "#f8f9fa",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -22px rgba(26, 26, 46, 0.28)",
        glow: "0 22px 60px -22px rgba(233, 69, 96, 0.45)",
      },
      keyframes: {
        "cta-pulse": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(233, 69, 96, 0.45)" },
          "50%": { boxShadow: "0 0 0 14px rgba(233, 69, 96, 0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "cta-pulse": "cta-pulse 2.6s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

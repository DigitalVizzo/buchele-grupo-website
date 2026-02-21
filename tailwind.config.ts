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
        bk: {
          blue: "#35B0E5",
          "blue-light": "#5fd3f3",
          gold: "#F5C831",
          "gold-light": "#fde68a",
          bg: "#05091a",
          surface: "#0D1524",
          "surface-2": "#111A2E",
        },
      },
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
      },
      backgroundImage: {
        "gradient-blue": "linear-gradient(135deg, #35B0E5, #5fd3f3)",
        "gradient-gold": "linear-gradient(135deg, #F5C831, #fde68a)",
      },
    },
  },
  plugins: [],
};
export default config;

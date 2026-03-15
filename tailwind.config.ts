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
        accent: "#D90429",
      },
      fontFamily: {
        switzer: ["var(--font-switzer)", "sans-serif"],
        khand: ["var(--font-khand)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

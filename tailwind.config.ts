import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        playfair: ['var(--font-playfair)', 'serif'],
      },
      colors: {
        background: "#FFFFFF",
        foreground: "#1A1A1A",
        offwhite: "#FAFAFA",
        gold: {
          DEFAULT: "#D4AF37",
          hover: "#C39F2A",
        }
      },
    },
  },
  plugins: [],
};
export default config;

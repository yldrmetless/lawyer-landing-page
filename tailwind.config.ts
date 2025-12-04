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
        "law-green": {
          DEFAULT: "#0b473a",
          dark: "#083029",
          light: "#0d5a4a",
        },
        "law-orange": {
          DEFAULT: "#e8a87c",
          dark: "#d4926a",
          light: "#f4c4a1",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;


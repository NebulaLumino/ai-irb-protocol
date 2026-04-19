import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          400: "hsl(174, 76, 36 / 0.4)",
          500: "hsl(174, 76, 36 / 0.5)",
          600: "hsl(174, 76, 36 / 0.6)",
          800: "hsl(174, 76, 36 / 0.8)",
        },
      },
    },
  },
  plugins: [],
};

export default config;

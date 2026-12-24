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
        forest: {
          DEFAULT: "#1A3C34",
          deep: "#122B25",
          soft: "#244F45",
        },
        sage: {
          DEFAULT: "#4A6B5D",
          tint: "#EAF0EC",
        },
        cream: "#F8F6F1",
        ochre: {
          DEFAULT: "#C98A2E",
          text: "#8C5C14",
          light: "#D8B26E",
          tint: "#F7EFE1",
        },
        charcoal: {
          DEFAULT: "#1C1E1C",
          muted: "#525B56",
          subtle: "#666F69",
        },
        rule: {
          DEFAULT: "#E2DDD3",
          strong: "#C9C3B6",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-source-serif)", "Georgia", "Cambria", "serif"],
      },
      maxWidth: {
        site: "1320px",
      },
    },
  },
  plugins: [],
};

export default config;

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
        midnight: "#101828",
        navy: "#0B1220",
        ivory: "#F6F7F2",
        lime: {
          electric: "#C8F36B",
          hover: "#B7E554",
        },
        violet: {
          soft: "#7167E8",
          hover: "#5E54D6",
        },
        slate: {
          muted: "#667085",
        },
        border: {
          subtle: "#E4E7EC",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      maxWidth: {
        site: "1440px",
      },
      borderRadius: {
        btn: "12px",
        card: "18px",
        featured: "24px",
      },
    },
  },
  plugins: [],
};

export default config;

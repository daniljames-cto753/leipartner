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
        plusJakartaSans: ["var(--font-plus-jakarta-sans)"],
        inter: ["var(--font-inter)"],
      },
      screens: {
        main: "1440px",
        mainA: "1920px",
        mb: "900px",
        nb: "1000px",
      },
      colors: {
        primary: "#01AC6A",
        dark: "#323232",
        gray: "#AAAAAA",
        borderGray: "#D7D7D7",
      },
      fontSize: {
        12: "12px",
        14: "14px",
        16: "16px",
        18: "18px",
        20: "20px",
        24: "24px",
        28: "28px",
        32: "32px",
        40: "40px",
      },
    },
  },
  plugins: [],
  jit: true,
  ...(process.env.NODE_ENV === "production" ? { cssnano: {} } : {}),
};
export default config;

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
        // Mac-inspired design tokens - light mode
        "mac-white": "#ffffff",
        "mac-light": "#f5f5f7",
        "mac-gray-light": "#e8e8ed",
        "mac-gray": "#d2d2d7",
        "mac-gray-dark": "#a1a1a6",
        "mac-black": "#1d1d1f",
        // Accent colors (Mac style - emphasis on blue)
        "mac-blue": "#0071e3",
        "mac-blue-hover": "#0077ed",
        "mac-red": "#ff3b30",
        "mac-green": "#34c759",
        "mac-orange": "#ff9500",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
        mono: [
          'Menlo',
          'Monaco',
          '"Courier New"',
          'monospace',
        ],
      },
      fontSize: {
        xs: ["12px", "16px"],
        sm: ["13px", "18px"],
        base: ["15px", "20px"],
        lg: ["17px", "22px"],
        xl: ["19px", "24px"],
        "2xl": ["21px", "26px"],
        "3xl": ["32px", "38px"],
        "4xl": ["40px", "48px"],
      },
      spacing: {
        "safe": "env(safe-area-inset-inline)",
      },
      borderRadius: {
        lg: "12px",
        md: "10px",
        sm: "8px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(0,0,0,0.05)",
        md: "0 2px 4px rgba(0,0,0,0.1)",
        lg: "0 4px 6px rgba(0,0,0,0.1)",
        xl: "0 10px 15px rgba(0,0,0,0.1)",
      },
    },
  },
  plugins: [],
};

export default config;

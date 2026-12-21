import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      black: "#000000",
      white: "#ffffff",
      
      bg: "var(--card)",
      surface: "var(--secondary)",
      "surface-2": "var(--muted)",
      text: "var(--foreground)",
      "text-muted": "var(--muted-foreground)",
      primary: "var(--primary)",
      "primary-soft": "var(--primary-soft)",
      accent: "var(--accent)",
      "accent-soft": "var(--accent-soft)",
      border: "var(--border)",
      success: "var(--success)",
      error: "var(--destructive)",
    },
    borderRadius: {
      none: "0",
      sm: "0.75rem",
      md: "1.25rem",
      lg: "2rem",
      full: "9999px",
    },
    boxShadow: {
      none: "0 0 #0000",
      md: "0 18px 50px rgba(0, 0, 0, 0.08)",
    },
    fontFamily: {
      sans: ["var(--font-inter)", "sans-serif"],
      heading: ["var(--font-inter)", "sans-serif"],
      display: ["var(--font-inter)", "sans-serif"],
      serif: ["var(--font-inter)", "sans-serif"],
      mono: ["var(--font-inter)", "sans-serif"],
    },
  },
  plugins: [],
};

export default config;

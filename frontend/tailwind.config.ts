import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(214 32% 91%)",
        background: "hsl(210 36% 98%)",
        foreground: "hsl(215 25% 15%)",
        primary: { DEFAULT: "hsl(207 100% 35%)", foreground: "white" },
        muted: { DEFAULT: "hsl(210 40% 96%)", foreground: "hsl(215 16% 47%)" },
        card: { DEFAULT: "white", foreground: "hsl(215 25% 15%)" }
      },
      boxShadow: {
        lightning: "0 1px 2px rgba(24, 50, 71, 0.08), 0 2px 8px rgba(24, 50, 71, 0.06)"
      }
    }
  },
  plugins: []
} satisfies Config;

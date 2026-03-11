/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Strict neutral palette for SaaS
        neutral: {
          950: "#0B0B0D",  // Almost black background
          900: "#1A1A1F",  // Dark backgrounds
          800: "#27272E",  // Card backgrounds
          400: "#A1A1A6",  // Body text
          50: "#FFFFFF",   // White
        },
      },
      spacing: {
        // 8px rhythm system (4px base unit)
        px: "1px",
        0: "0px",
        1: "0.25rem",     // 4px
        2: "0.5rem",      // 8px
        3: "0.75rem",     // 12px
        4: "1rem",        // 16px
        5: "1.25rem",     // 20px
        6: "1.5rem",      // 24px
        7: "1.75rem",     // 28px
        8: "2rem",        // 32px
        9: "2.25rem",     // 36px
        10: "2.5rem",     // 40px
        12: "3rem",       // 48px
        14: "3.5rem",     // 56px
        16: "4rem",       // 64px
        20: "5rem",       // 80px
        24: "6rem",       // 96px
        32: "8rem",       // 128px
      },
      borderRadius: {
        xl: "1rem",       // 16px
        "2xl": "1.5rem",  // 24px
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem", letterSpacing: "0" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem", letterSpacing: "-0.02em" }],
      },
      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
}

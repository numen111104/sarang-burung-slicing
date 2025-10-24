/** @type {import('tailwindcss').Config} */

// Color palette extracted from the design:
// Primary (Green): #869F77
// Secondary (Dark Brown): #4B4036
// Accent (Pink/Red): #D37A7B
// Warning (Gold): #B99555
// Base Background (Cream): #FBF7F0

export default {
  darkMode: "class",
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        // Base background for light mode (from image)
        "base-bg": "#FBF7F0",

        // Primary brand color (green)
        primary: {
          DEFAULT: "#869F77",
          light: "#A3B99A",
          dark: "#6A805F",
        },
        // Secondary brand color (dark brown)
        secondary: {
          DEFAULT: "#4B4036",
          light: "#726051",
          dark: "#3A3029",
        },
        // Accent color (pink/red)
        accent: {
          DEFAULT: "#D37A7B",
          light: "#E19FA0",
          dark: "#B86061",
        },
        // Standard semantic colors, as requested in prompt
        info: {
          DEFAULT: "#0EA5E9",
          light: "#38BDF8",
          dark: "#0284C7",
        },
        success: {
          DEFAULT: "#10B981",
          light: "#34D399",
          dark: "#059669",
        },
        // Warning (gold from design)
        warning: {
          DEFAULT: "#B99555",
          light: "#D3B47F",
          dark: "#9E7E43",
        },
        // Danger (standard red, but using accent as primary "danger" tone)
        danger: {
          DEFAULT: "#D37A7B", // Using accent color as default danger
          light: "#E19FA0",
          dark: "#B86061",
        },
        // Neutral grays for UI elements
        neutral: {
          DEFAULT: "#F3F4F6",
          dark: "#1F2937",
        },
      },
      fontFamily: {
        // Assuming 'Inter' as requested, though design might use a serif.
        // The design uses a serif, let's use 'Georgia' or 'Times' as a fallback.
        // 'Lora' or 'Playfair Display' would be good Google Font choices.
        // For this, I'll add a 'serif' family.
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Playfair Display"', "Georgia", "serif"], // Design uses a serif font for headings
      },
      borderRadius: {
        xl: "1rem", // 16px
        lg: "0.75rem", // 12px
        md: "0.5rem", // 8px
      },
      // Container centered with padding
      container: {
        center: true,
        padding: "1rem", // 24px
        screens: {
          sm: "640px",
          md: "768px",
          lg: "1024px",
          xl: "1280px",
        },
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"), // Using @tailwindcss/forms to reset styles, as it's cleaner than manual overrides.
  ],
};

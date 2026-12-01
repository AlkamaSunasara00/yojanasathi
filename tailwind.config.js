/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: { extend: {
    colors: {
      salt: "var(--salt)", paper: "var(--paper)", card: "var(--paper)", "paper-deep": "var(--tint)",
      indigo: { DEFAULT: "var(--indigo)", deep: "var(--indigo-deep)" }, haldi: "var(--haldi)",
      ink: { DEFAULT: "var(--ink)", soft: "var(--ink-soft)" }, line: "var(--line)", tint: "var(--tint)",
      ok: { DEFAULT: "var(--ok)", bg: "var(--ok-bg)", text: "var(--ok-text)" },
      warn: { DEFAULT: "var(--warn)", bg: "var(--warn-bg)", text: "var(--warn-text)" },
      no: { DEFAULT: "var(--no)", bg: "var(--no-bg)", text: "var(--no-text)" },
      leaf: "var(--indigo)", "leaf-dark": "var(--indigo-deep)", "leaf-tint": "var(--tint)",
      success: "var(--ok)", "success-tint": "var(--ok-bg)", marigold: "var(--haldi)", "marigold-tint": "var(--warn-bg)",
      brick: "var(--no)", "brick-tint": "var(--no-bg)", navy: "var(--indigo)", "navy-tint": "var(--tint)",
    },
    fontFamily: { display: ["var(--font-display)", "var(--font-body)", "sans-serif"], sans: ["var(--font-body)", '"Noto Sans Gujarati"', "system-ui", "sans-serif"] },
    maxWidth: { shell: "75rem" }, borderRadius: { control: "12px", card: "16px" },
    boxShadow: { card: "none", lift: "none", raised: "var(--shadow-raised)" },
    screens: { sm: "480px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1536px" },
  } }, plugins: [],
};

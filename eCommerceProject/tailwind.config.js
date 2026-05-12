/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white_color: "var(--white_color)",
        black_363738: "var(--black_363738)",
        white_f5f5f5: "var(--white_f5f5f5)",
        white_FEFAF1: "var(--white_FEFAF1)",
        whitetext_whiteFAFAFA: "var(-text_whiteFAFAFA)",
        text_black7D8184: "var(--text_black7D8184)",
        text_black000000: "var(--text_black000000)",
        red_DB4444: "var(--red_DB4444)",
        button_00FF66: "var(--button_00FF66)",
        hover_E07575: "var(--hover_E07575)",
        hover_A0BCE0: "var(--hover_A0BCE0)",       
      },
      fontFamily:{
        poppins : "var(--poppins)",
        inter : "var(--inter)"
      }
    },
    container: {
      center: true,
      padding: {
        // DEFAULT: '1rem',
        // sm: '1rem',
        // lg: '4rem',
        // xl: '5rem',
        // '2xl': '1rem',
      },
    },
  },
  plugins: [],
}
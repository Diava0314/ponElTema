/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          pink: "#FFECEF",
          blue: "#E8F0FE",
          green: "#E6F4EA",
          yellow: "#FEF7E0",
          purple: "#F3E8FD",
          peach: "#FFEFE6",
          cream: "#FCFBF9",
          dark: "#2F3E46",
        }
      },
      borderRadius: {
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        'pastel': '0 10px 30px -10px rgba(0, 0, 0, 0.05)',
        'pastel-hover': '0 20px 40px -15px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}

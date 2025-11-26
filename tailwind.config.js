/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    "bg-blue-500",
    "text-white",
    "bg-red-500",
    "text-green-500",
    "text-yellow-500",
    "bg-green-500",
  ],
  theme: {
    screens: {
      xs: "480px",   // small phones
      sm: "640px",   // phones / small devices
      md: "768px",   // tablets
      lg: "1024px",  // laptops
      xl: "1280px",  // desktops
      "2xl": "1536px", // big desktops
      "3xl": "1920px", // ultrawide/4K
    },
    extend: {
      fontFamily: {
        // Custom font
        eiko: ['"PP Eiko"', 'sans-serif'],
        brush: ['"Brush Script MT"', 'cursive'],
      },
      colors: {
        primary: "#1DA1F2",
        secondary: "#FF6F61",
      },
      spacing: {
        128: "32rem",
        144: "36rem",
      },
    },
  },
  plugins: [],
}

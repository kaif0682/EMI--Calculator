module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#142B4A",
        blue: "#2563EB",
        lightgrey: "#F8FAFC",
        green: "#16A34A",
        darkgrey: "#1E293B"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"]
      }
    }
  },
  plugins: []
};
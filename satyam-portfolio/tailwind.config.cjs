module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          500: "#007AFF",
          100: "#EAF4FF"
        }
      },
      borderRadius: {
        xl: "1rem"
      },
      boxShadow: {
        soft: "0 6px 18px rgba(15,23,42,0.06)"
      }
    }
  },
  plugins: []
};
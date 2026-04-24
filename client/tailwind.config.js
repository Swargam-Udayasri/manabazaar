/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefbf3",
          100: "#d6f5e1",
          200: "#b0ebc6",
          300: "#7bdda4",
          400: "#43cb81",
          500: "#1eb667",
          600: "#129654",
          700: "#117745",
          800: "#115f39",
          900: "#104f31"
        },
        ink: "#09111f",
        sunrise: "#fff6ec",
        clay: "#f4ebe1"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(15, 23, 42, 0.08)",
        glass: "0 10px 40px rgba(148, 163, 184, 0.14)"
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Manrope", "sans-serif"]
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top left, rgba(30,182,103,0.18), transparent 30%), radial-gradient(circle at top right, rgba(251,191,36,0.18), transparent 28%), linear-gradient(180deg, #f8fffb 0%, #eef6ff 100%)"
      }
    }
  },
  plugins: []
};

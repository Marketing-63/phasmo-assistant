/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090b10",
        panel: "#11151d",
        line: "#263040",
        toxic: "#7cffb2",
        danger: "#ff5f75",
        amber: "#ffd166",
      },
      boxShadow: {
        glow: "0 0 30px rgba(124, 255, 178, 0.14)",
      },
    },
  },
  plugins: [],
};

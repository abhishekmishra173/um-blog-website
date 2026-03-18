/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        dimBg: "#15171E", // A soft, deep slate background (not pitch black)
        dimCard: "#222531", // Slightly lighter for elevated cards
        dimText: "#F8FAFC", // Crisp off-white for high readability
        dimMuted: "#94A3B8", // Soft gray for secondary text
        dimAccent: "#38BDF8", // Sky blue for actions and highlights
      },
    },
  },
  plugins: [],
};

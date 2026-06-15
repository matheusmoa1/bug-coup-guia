export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        slateNight: "#0F172A",
        panel: "#1E293B",
        panelSoft: "#334155",
        quality: "#22C55E",
        skyBug: "#38BDF8",
        alert: "#FACC15",
        failure: "#EF4444",
        special: "#A855F7",
      },
      boxShadow: { glow: "0 0 0 1px rgba(56, 189, 248, 0.18), 0 18px 50px rgba(2, 6, 23, 0.45)" },
    },
  },
  plugins: [],
};

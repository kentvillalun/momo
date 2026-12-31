/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./components/**/*.{js,jsx}", "./app/**/*.{js,jsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        page: "var(--page)",
        card: "var(--card)",
        wall: "var(--wall)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        plum: "var(--plum)",
        "plum-pressed": "var(--plum-pressed)",
        "on-plum": "var(--on-plum)",
        "plum-pale": "var(--plum-pale)",
        line: "var(--line)",
        off: "var(--off)",
        bubble: "var(--bubble)",
        "on-bubble": "var(--on-bubble)",
        danger: "var(--danger)",
        dim: "var(--dim)",
        picked: "var(--picked)",
      },
      fontFamily: {
        title: ["Nunito-ExtraBold"],
        label: ["Allo-SemiBold"],
        body: ["Allo-Regular"],
      },
      transitionDuration: {
        press: "200ms",
      },
    },
  },
  plugins: [],
};

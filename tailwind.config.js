/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          1: "#0061ff",
          2: "rgba(0, 97, 255, 0.9)",
          3: "rgba(0, 97, 255, 0.96)",
        },
        black: {
          1: "#191d31",
          2: "#666876",
          3: "#8c8e98",
        },
      },
      fontFamily: {
        rubik: ["Rubik", "sans-serif"],
        "rubik-black": ["Rubik-Black", "sans-serif"],
        "rubik-black-italic": ["Rubik-BlackItalic", "sans-serif"],
        "rubik-bold": ["Rubik-Bold", "sans-serif"],
        "rubik-bold-italic": ["Rubik-BoldItalic", "sans-serif"],
        "rubik-extra-bold": ["Rubik-ExtraBold", "sans-serif"],
        "rubik-extra-bold-italic": ["Rubik-ExtraBoldItalic", "sans-serif"],
        "rubik-italic": ["Rubik-Italic", "sans-serif"],
        "rubik-light": ["Rubik-Light", "sans-serif"],
        "rubik-light-italic": ["Rubik-LightItalic", "sans-serif"],
        "rubik-medium": ["Rubik-Medium", "sans-serif"],
        "rubik-medium-italic": ["Rubik-MediumItalic", "sans-serif"],
        "rubik-regular": ["Rubik-Regular", "sans-serif"],
        "rubik-semibold": ["Rubik-SemiBold", "sans-serif"],
        "rubik-semibold-italic": ["Rubik-SemiBoldItalic", "sans-serif"],
      },
    },
  },
  plugins: [],
};

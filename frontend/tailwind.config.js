export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        fadein: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bouncein: {
          '0%': { transform: 'scale(0.97)' },
          '60%': { transform: 'scale(1.03)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        fadein: 'fadein 300ms ease-out',
        bouncein: 'bouncein 250ms ease-out',
      },
    },
  },
  plugins: [],
};

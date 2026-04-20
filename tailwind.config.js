/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  corePlugins: {
    preflight: false, // 🔥 ВОТ ЭТО КРИТИЧНО
  },
  theme: {
    extend: {},
  },
  plugins: [],
};

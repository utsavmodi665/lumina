// Shared design tokens for every Lumina web app.
export default {
  theme: {
    extend: {
      colors: {
        emerald: { DEFAULT: '#0E4D47', 50: '#EAF3F2', 100: '#CFE3E1', 300: '#5E9A94', 500: '#1B6F67', 700: '#0E4D47', 900: '#082F2B' },
        gold: { DEFAULT: '#8C6A1F', 50: '#F7F1E1', 100: '#EBDCB4', 300: '#C4A253', 500: '#A9822E', 700: '#8C6A1F', 900: '#5A4312' },
        paper: '#F6F4EE',
        ink: '#10201E',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
};

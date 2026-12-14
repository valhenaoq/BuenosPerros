module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"DM Serif Display"', 'Georgia', 'serif']
      },
      colors: {
        forest: { 50: '#f0f7f3', 100: '#dcebe2', 200: '#b9d7c6', 300: '#8dbda3', 400: '#5f9c7d', 500: '#3f7f60', 600: '#2f664c', 700: '#26523e', 800: '#1f4233', 900: '#17332a', 950: '#0d1f19' },
        cream: { 50: '#fdfbf6', 100: '#faf5ea', 200: '#f3e9d2', 300: '#e9d8b4' },
        terracotta: { 50: '#fdf3ef', 100: '#fae3d9', 400: '#e0825f', 500: '#d06a45', 600: '#b65434', 700: '#944330' },
        sun: { 200: '#fff0c2', 300: '#ffe08a', 400: '#ffd15c', 500: '#ffbf1f' },
        mint: { 200: '#d4f5e1', 300: '#a8e8c2', 400: '#7cd8a3' },
        coral: { 200: '#ffd9c9', 300: '#ffb59a' },
        lilac: { 200: '#e8e1ff', 300: '#cfc2ff' },
        zest: { 200: '#ecfcc8', 300: '#d9f99d', 400: '#c6ef74' }
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(23,51,42,0.25)'
      }
    }
  },
  plugins: []
};

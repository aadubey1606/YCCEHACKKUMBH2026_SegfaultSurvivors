/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        clinical: {
          canvas: '#F4F7F8',
          surface: '#FFFFFF',
          border: '#E1ECEB',
          mint: '#EAF4F3',
          mintStrong: '#7ED4C8',
          tealDark: '#0F4C4C',
          tealMid: '#165B5B',
          tealAccent: '#1CB5A3',
          tealButton: '#149E8E',
          ink: '#102A2E',
          muted: '#566B6E',
          amber: '#E59866',
          coral: '#D96B52',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        clinical: '0 8px 24px rgba(15, 76, 76, 0.06)',
        clinicalHover: '0 12px 28px rgba(15, 76, 76, 0.10)',
      },
      borderRadius: {
        card: '16px',
      },
    },
  },
  plugins: [],
};

const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { paper: c('paper'), ink: c('ink'), card: c('card'), gold: '#D99A2B', forest: c('forest'), navy: '#14213D', ivory: '#F7F3EA' },
    fontFamily: { display: ['"Playfair Display"', 'Georgia', 'serif'], body: ['Inter', 'system-ui', 'sans-serif'], mono: ['"JetBrains Mono"', 'monospace'] },
    boxShadow: { soft: '0 10px 30px -18px rgb(20 33 61 / 0.35)' },
  } },
};

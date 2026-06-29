/* ============================================================
   Edmundo Nejm Jr. Advocacia - tailwind.config.js
   Build ESTATICO do Tailwind (substitui o cdn.tailwindcss.com).
   Espelha o config inline que existia no <head> (uniao de todas as
   paginas). Gera assets/css/tw.css via:
     npx tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.input.css -o assets/css/tw.css --minify
   Reexecutar sempre que adicionar classes Tailwind novas no HTML/JS.
   ============================================================ */
module.exports = {
  content: ['./**/*.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        ink: '#171617',
        'ink-2': '#1f1e20',
        graphite: '#404040',
        legal: '#04576e',
        'legal-bright': '#0a6a86',
        ivory: '#e2ebd3',
        'ivory-dim': '#cdd8ba',
        paper: '#eef2e6',
        accent: '#c4081a'
      },
      fontFamily: {
        engrave: ['Cinzel', 'Times New Roman', 'serif'],
        display: ['"Cormorant Garamond"', 'Cinzel', 'serif'],
        heading: ['"TT Firs Neue"', 'Montserrat', 'Inter', 'sans-serif'],
        body: ['"TT Interphases"', 'Inter', 'Montserrat', 'sans-serif']
      },
      fontSize: {
        'display-lg': ['68px', { lineHeight: '1.04', fontWeight: '600' }],
        'display-mobile': ['40px', { lineHeight: '1.08', fontWeight: '600' }],
        'headline-md': ['38px', { lineHeight: '1.18', fontWeight: '600' }],
        'headline-mobile': ['28px', { lineHeight: '1.22', fontWeight: '600' }],
        'title-sm': ['20px', { lineHeight: '1.4', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '1.7', fontWeight: '400' }],
        'body-base': ['16px', { lineHeight: '1.65', fontWeight: '400' }],
        'label-caps': ['11px', { lineHeight: '1.2', letterSpacing: '0.22em', fontWeight: '500' }],
        'button-text': ['14px', { lineHeight: '1', letterSpacing: '0.04em', fontWeight: '500' }]
      },
      spacing: { '2xs': '4px', xs: '8px', sm: '16px', md: '24px', lg: '32px', xl: '48px', '2xl': '64px', '3xl': '96px' },
      boxShadow: {
        soft: '0 24px 70px -28px rgba(23, 22, 23, 0.22)',
        lift: '0 32px 80px -30px rgba(23, 22, 23, 0.30)'
      },
      maxWidth: { content: '74rem' }
    }
  }
};

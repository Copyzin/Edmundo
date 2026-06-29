/* ============================================================
   Edmundo Nejm Jr. Advocacia - i18n.en.chrome.js
   Dicionario EN COMPARTILHADO do chrome (header, footer, menu mobile,
   seletor de idioma, FAB/widget WhatsApp). Carregado em TODA pagina
   (home, /blog, artigos) para nao duplicar estas chaves por pagina.
   Acumula em window.__I18N_EN via Object.assign (ordem de carga livre).
   ============================================================ */
window.__I18N_EN = Object.assign(window.__I18N_EN || {}, {
  /* brand / nav (header + footer + menu mobile) */
  'brand.sub': 'Law Firm',
  'nav.sobre': 'About',
  'nav.areas': 'Practice areas',
  'nav.metodo': 'Method',
  'nav.escritorio': 'Office',
  'nav.blog': 'Insights',

  /* menu mobile / seletor de idioma */
  'menu.openAria': 'Open menu',
  'menu.closeAria': 'Close menu',
  'menu.addr': 'Av. Paulista, 1636 &middot; Sao Paulo &middot; SP',
  'lang.ariaSelect': 'Select language',

  /* CTAs do chrome (header, menu mobile, sticky bar, painel do widget) */
  'cta.header': 'Talk to the firm',
  'cta.mobilePill': 'Talk to the firm',
  'cta.sticky': 'Talk to the firm',
  'cta.waPanel': 'Chat on WhatsApp',

  /* WhatsApp (FAB + widget + mensagem padrao das URLs wa.me) */
  'wa.fabAria': 'Chat with us on WhatsApp',
  'wa.msg.default': "Hello, I'd like to request legal guidance and understand better how the firm works.",
  'wa.teaser': 'Hello, how can I help?',
  'wa.msg1': "Hello! I'm the virtual assistant of the Edmundo Nejm Jr. firm. I have a few answers here. Choose a topic below.",
  'wa.msg2': 'Hello! I can share some information about the firm. Tap a question to get started.',
  'wa.msg3': 'Hello! See the most frequent questions below or talk directly with Dr. Edmundo on WhatsApp.',
  'wa.end': 'Have another question? Just reach out on WhatsApp.',
  'wa.faqs': [
    { q: 'How does the first contact work?', a: 'Get in touch via WhatsApp. We carry out an initial analysis with no obligation and indicate the best way to act.' },
    { q: 'Does the firm serve companies of any size?', a: 'Yes. We serve everyone from startups being structured to large groups in highly complex corporate transactions.' },
    { q: 'What are the main practice areas?', a: 'Corporate law, mergers and acquisitions, capital markets, corporate governance and financial structuring.' },
    { q: 'Can service be provided remotely?', a: 'Yes. We serve clients throughout Brazil, in person in Sao Paulo or by video conference.' },
    { q: 'How are fees determined?', a: 'Fees are discussed at the first contact, according to the complexity and scope of each transaction.' }
  ],

  /* footer */
  'footer.tagline': 'Corporate law and highly complex corporate and financial transactions.',
  'footer.navH': 'Navigation',
  'footer.contactH': 'Contact',
  'footer.waLine': '(11) 99186-4862 &middot; WhatsApp',
  'footer.phoneLine': '(11) 99186-4862 &middot; Phone',
  'footer.addr': 'Av. Paulista, 1636 &middot; Suite 706 &middot; Sao Paulo - SP',
  'footer.copyAria': 'Copy email',
  'footer.copied': 'Email copied',
  'footer.copyright': '&copy; <span id="year">2026</span> Edmundo Nejm Junior Sociedade Individual de Advocacia. All rights reserved.'
});

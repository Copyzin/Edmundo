/* ============================================================
   Edmundo Nejm Jr. Advocacia - blog-render.js
   Renderiza, a partir de window.__POSTS (posts.js):
   - Home: board com os 3 artigos em destaque -> #blogBoard
   - /blog: lista agrupada por categoria, acordeao expansivel -> #blogList
   Le o idioma atual (html[data-lang]) e re-renderiza no evento 'i18n:applied'.
   Roda como defer ANTES do main.js (cards existem quando o GSAP monta os reveals).
   ============================================================ */
(function () {
  'use strict';
  var DATA = window.__POSTS;
  if (!DATA) return;

  var boardEl = document.getElementById('blogBoard');
  var listEl = document.getElementById('blogList');
  var relatedEl = document.getElementById('articleRelated');
  if (!boardEl && !listEl && !relatedEl) return;

  var MONTHS = {
    pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };
  var LABELS = {
    pt: { read: 'Ler artigo', expand: 'Mostrar resumo' },
    en: { read: 'Read article', expand: 'Show summary' }
  };

  function lang() {
    return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'pt';
  }
  // URL do artigo por idioma: EN aponta para /blog/en/<slug>/ (corpo traduzido em arquivo proprio).
  function postUrl(p, l) { return l === 'en' ? '/blog/en/' + p.slug + '/' : p.url; }
  function L(l) { return DATA.posts.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }); }
  function catLabel(key, l) {
    var c = DATA.categories[key];
    return c ? (c[l] || c.pt) : key;
  }
  function fmtDate(iso, l) {
    var p = String(iso).split('-'); // YYYY-MM-DD, sem Date() p/ evitar timezone
    if (p.length !== 3) return '';
    var m = MONTHS[l][parseInt(p[1], 10) - 1] || '';
    return l === 'en' ? (m + ' ' + parseInt(p[2], 10) + ', ' + p[0]) : (parseInt(p[2], 10) + ' ' + m + ' ' + p[0]);
  }
  function truncate(s, n) {
    if (!s || s.length <= n) return s;
    var cut = s.slice(0, n);
    var sp = cut.lastIndexOf(' ');
    return (sp > 40 ? cut.slice(0, sp) : cut).replace(/[.,;:\s]+$/, '') + '…';
  }
  function iconArrow() {
    return '<span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>';
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ---------- Board da home (3 destaques) ---------- */
  function featuredPosts() {
    var sorted = L();
    var feat = sorted.filter(function (p) { return p.featured; });
    var rest = sorted.filter(function (p) { return !p.featured; });
    return feat.concat(rest).slice(0, 3);
  }
  function renderBoard(l) {
    var lab = LABELS[l];
    boardEl.innerHTML = '';
    featuredPosts().forEach(function (p) {
      var t = p[l] || p.pt;
      var a = document.createElement('a');
      a.className = 'post-card';
      a.href = postUrl(p, l);
      a.setAttribute('data-anim', 'service-card');
      a.innerHTML =
        '<div class="post-tag">' + esc(catLabel(p.category, l)) + '</div>' +
        '<h3 class="post-title font-heading">' + esc(t.title) + '</h3>' +
        '<p class="post-text">' + esc(truncate(t.excerpt, 150)) + '</p>' +
        '<span class="post-link">' + esc(lab.read) + ' ' + iconArrow() + '</span>';
      boardEl.appendChild(a);
    });
  }

  /* ---------- Lista /blog (acordeao por categoria) ---------- */
  function renderList(l) {
    var lab = LABELS[l];
    var byCat = {};
    L().forEach(function (p) { (byCat[p.category] = byCat[p.category] || []).push(p); });
    listEl.innerHTML = '';

    DATA.categoryOrder.forEach(function (key) {
      var items = byCat[key];
      if (!items || !items.length) return;
      var sec = document.createElement('section');
      sec.className = 'blog-cat';
      sec.id = 'cat-' + key; // ancora p/ o dropdown Conteudo (scroll-margin-top no CSS)
      var head = '<header class="blog-cat__head" data-anim="section-title">' +
        '<span class="blog-cat__dot" aria-hidden="true"></span>' +
        '<h2 class="blog-cat__title font-display">' + esc(catLabel(key, l)) + '</h2>' +
        '<span class="blog-cat__count">' + items.length + '</span></header>';
      var rows = '<ul class="blog-list">';
      items.forEach(function (p) {
        var t = p[l] || p.pt;
        rows +=
          '<li class="blog-item" data-anim="about-text">' +
            '<button type="button" class="blog-item__head" aria-expanded="false">' +
              '<span class="blog-item__title font-heading">' + esc(t.title) + '</span>' +
              '<span class="blog-item__meta">' + esc(fmtDate(p.date, l)) + ' &middot; ' + esc(t.read) + '</span>' +
              '<span class="blog-item__chevron material-symbols-outlined" aria-hidden="true">expand_more</span>' +
            '</button>' +
            '<div class="blog-item__reveal"><div class="blog-item__reveal-inner">' +
              '<p class="blog-item__excerpt">' + esc(t.excerpt) + '</p>' +
              '<a class="blog-item__more" href="' + postUrl(p, l) + '">' + esc(lab.read) + ' ' + iconArrow() + '</a>' +
            '</div></div>' +
          '</li>';
      });
      rows += '</ul>';
      sec.innerHTML = head + rows;
      listEl.appendChild(sec);
    });

    wireAccordion();
  }

  function wireAccordion() {
    Array.prototype.forEach.call(listEl.querySelectorAll('.blog-item__head'), function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.blog-item');
        var open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  }

  /* ---------- Artigos relacionados (pagina de artigo) ---------- */
  function renderRelated(l) {
    var cat = relatedEl.getAttribute('data-category');
    var current = relatedEl.getAttribute('data-current');
    var same = L().filter(function (p) { return p.category === cat && p.slug !== current; });
    var pool = same.length ? same : L().filter(function (p) { return p.slug !== current; });
    var picks = pool.slice(0, 2);
    relatedEl.innerHTML = '';
    picks.forEach(function (p) {
      var t = p[l] || p.pt;
      var a = document.createElement('a');
      a.className = 'related-card';
      a.href = postUrl(p, l);
      a.innerHTML =
        '<span class="related-card__cat">' + esc(catLabel(p.category, l)) + '</span>' +
        '<span class="related-card__title">' + esc(t.title) + '</span>';
      relatedEl.appendChild(a);
    });
  }

  /* No primeiro load, os [data-anim] sao revelados pelo GSAP do main.js (ScrollTrigger).
     Num re-render (troca de idioma), os nos sao recriados e o GSAP nao os conhece — entao
     forcamos a visibilidade para nao ficarem presos em opacity:0. */
  function forceShowAll() {
    Array.prototype.forEach.call(document.querySelectorAll('#blogBoard [data-anim], #blogList [data-anim]'), function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.filter = 'none';
    });
  }

  /* ---------- ciclo de render ---------- */
  var rendered = false;
  function render() {
    var l = lang();
    if (boardEl) renderBoard(l);
    if (listEl) renderList(l);
    if (relatedEl) renderRelated(l);
    if (rendered) forceShowAll();
    rendered = true;
  }

  /* CTA WhatsApp especifico do artigo: monta o href com a mensagem (PT) sem encode manual. */
  function wireArticleCta() {
    var el = document.querySelector('[data-wa-msg]');
    if (!el) return;
    var msg = el.getAttribute('data-wa-msg');
    el.setAttribute('href', 'https://wa.me/5511991864862?text=' + encodeURIComponent(msg));
  }

  /* Deep-link de categoria: vindo de /blog/#cat-<chave> (clique no dropdown da home),
     o scroll nativo falha porque a lista e montada por JS apos o load (o alvo ainda nao
     existe no DOM). Apos o primeiro render, posiciona manualmente. scroll-margin-top no
     CSS cuida do offset do header fixo. */
  function scrollToHashCategory() {
    if (!listEl) return;
    var h = location.hash || '';
    if (h.indexOf('#cat-') !== 0) return;
    var el = document.getElementById(h.slice(1));
    if (!el) return;
    // espera 2 frames p/ o layout assentar (fontes/Tailwind CDN) antes de medir a posicao
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { el.scrollIntoView({ behavior: 'auto', block: 'start' }); });
    });
  }

  render();
  wireArticleCta();
  scrollToHashCategory();
  document.addEventListener('i18n:applied', render);
})();

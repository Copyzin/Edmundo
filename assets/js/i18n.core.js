/* ============================================================
   Edmundo Nejm Jr. Advocacia - i18n.core.js
   Engine de internacionalizacao reutilizavel (PT-BR padrao + EN).
   - PT e canonico no HTML; o snapshot PT vem do proprio DOM no init().
   - EN vem de window.__I18N_EN (arquivo i18n.en.js, pre-buscado por prefetch).
   - Carregado como defer ANTES do main.js: aplica EN antes dos splitters de caractere.
   - Reutilizavel em qualquer pagina: basta incluir este core + um dicionario __I18N_EN
     e o bootstrap inline no <head>. Comentarios em ASCII puro, uma linha.

   Marcacao suportada (ver index.html):
     data-i18n="chave"                 -> textContent
     data-i18n-html="chave"            -> innerHTML (markup confiavel do dicionario)
     data-i18n-attr="attr:chave; ..."  -> setAttribute por par
     data-i18n-wa                      -> reescreve so o parametro ?text= das URLs wa.me
     data-i18n-json="attr:chave; ..."  -> grava JSON.stringify(dict[chave]) no atributo
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'enjr.lang';
  // Cada pagina declara seus dicionarios EN em window.__I18N_EN_SRCS (chrome compartilhado +
  // dict da pagina). Fallback para a home se nao declarado.
  var EN_SRCS = (window.__I18N_EN_SRCS && window.__I18N_EN_SRCS.length)
    ? window.__I18N_EN_SRCS.slice()
    : ['assets/js/i18n.en.chrome.js?v=1', 'assets/js/i18n.en.js?v=2'];
  var WA_MSG_KEY = 'wa.msg.default';
  var current = 'pt-BR';

  function getStored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setStored(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function htmlLangOf(lang) { return lang === 'en' ? 'en' : 'pt-BR'; }

  /* ---------- coleta dos alvos marcados ---------- */
  function targets() {
    return document.querySelectorAll('[data-i18n],[data-i18n-html],[data-i18n-attr],[data-i18n-wa],[data-i18n-json]');
  }
  /* "attr:chave; attr2:chave2" -> [[attr,chave],...] */
  function parsePairs(spec) {
    var out = [];
    (spec || '').split(';').forEach(function (chunk) {
      var s = chunk.trim();
      if (!s) return;
      var idx = s.indexOf(':');
      if (idx === -1) return;
      out.push([s.slice(0, idx).trim(), s.slice(idx + 1).trim()]);
    });
    return out;
  }

  /* ---------- snapshot PT (uma vez, com DOM limpo, ANTES do main.js fragmentar) ---------- */
  function snapshot() {
    Array.prototype.forEach.call(targets(), function (el) {
      if (el.__i18nPT) return;
      var pt = { attrs: {}, json: {} };
      if (el.hasAttribute('data-i18n')) pt.text = el.textContent;
      if (el.hasAttribute('data-i18n-html')) pt.html = el.innerHTML;
      if (el.hasAttribute('data-i18n-attr')) {
        parsePairs(el.getAttribute('data-i18n-attr')).forEach(function (p) { pt.attrs[p[0]] = el.getAttribute(p[0]); });
      }
      if (el.hasAttribute('data-i18n-wa')) pt.wa = el.getAttribute('href');
      if (el.hasAttribute('data-i18n-json')) {
        parsePairs(el.getAttribute('data-i18n-json')).forEach(function (p) { pt.json[p[0]] = el.getAttribute(p[0]); });
      }
      el.__i18nPT = pt;
    });
  }

  /* Reescreve so o parametro ?text= preservando %20 (encodeURIComponent, nao '+' do
     URLSearchParams) para o WhatsApp exibir os espacos corretamente. */
  function setWaText(href, msg) {
    var enc = encodeURIComponent(msg);
    if (/[?&]text=/.test(href)) return href.replace(/([?&]text=)[^&#]*/, '$1' + enc);
    return href + (href.indexOf('?') === -1 ? '?' : '&') + 'text=' + enc;
  }

  /* ---------- aplicar idioma a um elemento ---------- */
  function applyEl(el, lang, dict) {
    var pt = el.__i18nPT || { attrs: {}, json: {} };

    if (el.hasAttribute('data-i18n')) {
      var k = el.getAttribute('data-i18n');
      if (lang === 'en') { if (dict && dict[k] != null) el.textContent = dict[k]; }
      else if (pt.text != null) el.textContent = pt.text;
    }
    if (el.hasAttribute('data-i18n-html')) {
      var kh = el.getAttribute('data-i18n-html');
      if (lang === 'en') { if (dict && dict[kh] != null) el.innerHTML = dict[kh]; }
      else if (pt.html != null) el.innerHTML = pt.html;
    }
    if (el.hasAttribute('data-i18n-attr')) {
      parsePairs(el.getAttribute('data-i18n-attr')).forEach(function (p) {
        var attr = p[0], key = p[1];
        if (lang === 'en') { if (dict && dict[key] != null) el.setAttribute(attr, dict[key]); }
        else if (pt.attrs && pt.attrs[attr] != null) el.setAttribute(attr, pt.attrs[attr]);
      });
    }
    if (el.hasAttribute('data-i18n-wa')) {
      if (lang === 'en') {
        var msg = dict && dict[WA_MSG_KEY];
        if (msg != null) el.setAttribute('href', setWaText(pt.wa || el.getAttribute('href'), msg));
      } else if (pt.wa != null) el.setAttribute('href', pt.wa);
    }
    if (el.hasAttribute('data-i18n-json')) {
      parsePairs(el.getAttribute('data-i18n-json')).forEach(function (p) {
        var attr = p[0], key = p[1];
        if (lang === 'en') {
          if (dict && dict[key] != null) { try { el.setAttribute(attr, JSON.stringify(dict[key])); } catch (e) {} }
        } else if (pt.json && pt.json[attr] != null) el.setAttribute(attr, pt.json[attr]);
      });
    }
  }

  function applyDOM(lang) {
    var dict = window.__I18N_EN || null;
    if (lang === 'en' && !dict) return false;
    Array.prototype.forEach.call(targets(), function (el) { applyEl(el, lang, dict); });
    document.documentElement.lang = htmlLangOf(lang);
    document.documentElement.setAttribute('data-lang', lang);
    return true;
  }

  /* ---------- carregamento sob demanda dos dicionarios EN (multiplas fontes) ---------- */
  var loadedSrcs = {}, loadingEN = false, enQueue = [];
  function markAllLoaded() { EN_SRCS.forEach(function (s) { loadedSrcs[s] = true; }); }
  function ensureEN(cb) {
    var pending = EN_SRCS.filter(function (s) { return !loadedSrcs[s]; });
    if (pending.length === 0) return cb(window.__I18N_EN || null);
    enQueue.push(cb);
    if (loadingEN) return;
    loadingEN = true;
    var remaining = pending.length;
    function done() {
      remaining -= 1;
      if (remaining > 0) return;
      loadingEN = false;
      var q = enQueue.slice(); enQueue = [];
      q.forEach(function (f) { f(window.__I18N_EN || null); });
    }
    pending.forEach(function (src) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { loadedSrcs[src] = true; done(); };
      s.onerror = function () { loadedSrcs[src] = true; done(); };
      (document.head || document.documentElement).appendChild(s);
    });
  }

  /* ============================================================
     DROPDOWN de idioma (desktop + mobile, mesmo comportamento)
     Padrao da agencia: caret como <span>, data-dropdown="language",
     init incondicional (CSS controla visibilidade por breakpoint).
     ============================================================ */
  function eachSwitch(fn) { Array.prototype.forEach.call(document.querySelectorAll('[data-dropdown="language"]'), fn); }
  function isOpen(sw) { return sw.classList.contains('is-open'); }
  function openSwitch(sw) {
    sw.classList.add('is-open');
    var t = sw.querySelector('.lang-trigger'); if (t) t.setAttribute('aria-expanded', 'true');
  }
  function closeAll(except) {
    eachSwitch(function (sw) {
      if (sw === except) return;
      sw.classList.remove('is-open');
      var t = sw.querySelector('.lang-trigger'); if (t) t.setAttribute('aria-expanded', 'false');
    });
  }

  function updateActive(lang) {
    var label = lang === 'en' ? 'EN' : 'PT';
    eachSwitch(function (sw) {
      var cur = sw.querySelector('.lang-current'); if (cur) cur.textContent = label;
      Array.prototype.forEach.call(sw.querySelectorAll('[data-lang]'), function (opt) {
        var on = opt.getAttribute('data-lang') === lang;
        opt.setAttribute('aria-selected', on ? 'true' : 'false');
        opt.classList.toggle('is-active', on);
      });
    });
  }

  function mountDropdown() {
    eachSwitch(function (sw) {
      var trigger = sw.querySelector('.lang-trigger');
      var menu = sw.querySelector('.lang-menu');
      if (!trigger || !menu) return;

      trigger.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        if (isOpen(sw)) closeAll();
        else { closeAll(sw); openSwitch(sw); }
      });
      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!isOpen(sw)) { closeAll(sw); openSwitch(sw); }
          var first = menu.querySelector('[data-lang]'); if (first) first.focus();
        } else if (e.key === 'Escape') { closeAll(); }
      });

      Array.prototype.forEach.call(menu.querySelectorAll('[data-lang]'), function (opt) {
        opt.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          setLang(opt.getAttribute('data-lang'));
          closeAll();
          if (trigger.focus) trigger.focus();
        });
        opt.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); opt.click(); }
          else if (e.key === 'ArrowDown') { e.preventDefault(); var n = opt.nextElementSibling; if (n) n.focus(); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); var p = opt.previousElementSibling; if (p) p.focus(); else trigger.focus(); }
          else if (e.key === 'Escape') { e.preventDefault(); closeAll(); trigger.focus(); }
        });
      });
    });

    document.addEventListener('click', function (e) {
      var inside = false;
      eachSwitch(function (sw) { if (sw.contains(e.target)) inside = true; });
      if (!inside) closeAll();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
  }

  /* ============================================================
     TROCA DE IDIOMA
     ============================================================ */
  function setLang(next, opts) {
    next = (next === 'en') ? 'en' : 'pt-BR';
    opts = opts || {};
    if (next === current && !opts.force) return;

    /* Paginas de artigo (corpo longo em arquivo separado por idioma): persiste e navega
       para a URL equivalente declarada em <link rel="alternate" hreflang>. */
    var mode = (document.body && document.body.getAttribute('data-i18n-mode')) || 'live';
    if (mode === 'navigate' && !opts.fromStorage) {
      setStored(next);
      var alt = document.querySelector('link[rel="alternate"][hreflang="' + (next === 'en' ? 'en' : 'pt-BR') + '"]');
      if (alt && alt.getAttribute('href')) { location.assign(alt.getAttribute('href')); return; }
      /* sem alternate declarado: cai para troca ao vivo abaixo */
    }

    function commit(lang) {
      current = lang;
      if (!opts.fromStorage) setStored(lang);
      updateActive(lang);
      if (window.__i18nRebuild) { try { window.__i18nRebuild(); } catch (e) {} }
      emitApplied(lang);
    }

    if (next === 'en') {
      ensureEN(function (dict) {
        if (!dict || !applyDOM('en')) { commit('pt-BR'); return; }
        commit('en');
      });
    } else {
      applyDOM('pt-BR');
      commit('pt-BR');
    }
  }

  /* Avisa modulos de pagina (ex.: blog-render.js) que o idioma foi aplicado, para re-renderizar. */
  function emitApplied(lang) {
    try { document.dispatchEvent(new CustomEvent('i18n:applied', { detail: { lang: lang } })); } catch (e) {}
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    snapshot();
    mountDropdown();

    var stored = getStored();
    var lang = (stored === 'en') ? 'en' : 'pt-BR';

    if (lang === 'en') {
      // Visitante de retorno em EN: o bootstrap ja injetou os dicts (document.write),
      // entao window.__I18N_EN existe; marca como carregados p/ nao rebuscar.
      if (window.__I18N_EN) markAllLoaded();
      ensureEN(function (dict) {
        if (dict && applyDOM('en')) current = 'en';
        else { current = 'pt-BR'; applyDOM('pt-BR'); }
        updateActive(current);
        document.documentElement.classList.add('i18n-ready');
        emitApplied(current);
      });
    } else {
      current = 'pt-BR';
      document.documentElement.lang = 'pt-BR';
      document.documentElement.setAttribute('data-lang', 'pt-BR');
      updateActive('pt-BR');
      document.documentElement.classList.add('i18n-ready');
      emitApplied('pt-BR');
    }

    window.addEventListener('storage', function (e) {
      if (e.key === KEY && e.newValue && e.newValue !== current) {
        setLang(e.newValue, { fromStorage: true });
      }
    });

    window.__i18n = { setLang: setLang, current: function () { return current; } };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

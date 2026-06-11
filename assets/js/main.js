/* ============================================================
   Edmundo Nejm Jr. Advocacia - main.js
   Vanilla JS + GSAP 3 + ScrollTrigger
   Padroes: landing-patterns.md
   ============================================================ */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGSAP = typeof window.gsap !== 'undefined';
  var hasST = typeof window.ScrollTrigger !== 'undefined';

  if (!hasGSAP || !hasST || prefersReduced) {
    document.documentElement.classList.add('reveal-immediate');
  }
  if (hasGSAP && hasST) {
    gsap.registerPlugin(ScrollTrigger);
    /* Sem lag-smoothing: apos um stall de frame (compile do Tailwind CDN, aba reativada,
       CPU lenta) o GSAP avanca pelo tempo real e salta para o estado correto em vez de
       segurar os [data-anim] em opacity:0 e revela-los atrasados (flash de itens em branco). */
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    // ano fixo: ambiente do build nao expoe Date.now confiavel; mantem 2026 do markup se falhar
    try { yearEl.textContent = String(new Date().getFullYear()); } catch (e) {}
  }

  /* ============================================================
     HEADER - scroll-linked exit + threshold reveal
     ============================================================ */
  var header = document.getElementById('siteHeader');
  var hero = document.querySelector('.hero');
  var EXIT_ZONE = 220;
  var UP_REVEAL_THRESHOLD = 60;
  var DOWN_DELTA_THRESHOLD = 6;
  var lastY = window.scrollY || 0;
  var upAccum = 0;

  function updateHeader() {
    if (!header) return;
    var y = window.scrollY || 0;
    var heroH = hero ? hero.offsetHeight : 0;
    header.classList.toggle('is-elevated', y > 8);
    var exitStart = Math.max(heroH - EXIT_ZONE, 0);

    if (!hero || y < exitStart) {
      header.style.transition = '';
      header.style.transform = 'translateY(0)';
      header.classList.remove('is-hidden');
      upAccum = 0;
    } else if (y < heroH) {
      var p = Math.min((y - exitStart) / EXIT_ZONE, 1);
      header.style.transition = 'none';
      header.style.transform = 'translateY(' + (-p * 100) + '%)';
      header.classList.remove('is-hidden');
      upAccum = 0;
    } else {
      header.style.transition = '';
      header.style.transform = '';
      var dy = y - lastY;
      if (dy < 0) { upAccum += -dy; }
      else if (dy > DOWN_DELTA_THRESHOLD) { upAccum = 0; }
      if (upAccum >= UP_REVEAL_THRESHOLD) { header.classList.remove('is-hidden'); }
      else { header.classList.add('is-hidden'); }
    }
    lastY = y;
  }

  /* ============================================================
     FLOATING - sticky bar + FAB visibility (mobile)
     ============================================================ */
  var fab = document.getElementById('whatsappFab');
  var stickyBar = document.getElementById('mobileStickyBar');

  function updateFloat() {
    if (!hero) return;
    var show = (window.scrollY || 0) > hero.offsetHeight * 0.55;
    if (stickyBar) stickyBar.classList.toggle('is-visible', show);
    if (fab) fab.classList.toggle('is-visible', show);
  }

  /* ---------- rAF-throttled scroll ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      updateHeader();
      updateFloat();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { updateHeader(); updateFloat(); });
  updateHeader();
  updateFloat();

  /* ============================================================
     MOBILE MENU - clip-path splash + staggered items
     ============================================================ */
  var menuToggle = document.getElementById('menuToggle');
  var mobileMenu = document.getElementById('mobileMenu');
  var menuItems = mobileMenu ? mobileMenu.querySelectorAll('[data-menu-item], [data-menu-cta]') : [];

  function revealMenuItems() {
    if (hasGSAP && !prefersReduced) {
      gsap.to(menuItems, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.07, delay: 0.18 });
    } else {
      menuItems.forEach(function (el) { el.style.opacity = '1'; el.style.transform = 'none'; });
    }
  }
  function resetMenuItems() {
    menuItems.forEach(function (el) { el.style.opacity = ''; el.style.transform = ''; });
  }
  function openMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('is-open');
    document.body.classList.add('menu-open');
    if (menuToggle) { menuToggle.setAttribute('aria-expanded', 'true'); menuToggle.setAttribute('aria-label', 'Fechar menu'); }
    revealMenuItems();
  }
  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (menuToggle) { menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Abrir menu'); }
    window.setTimeout(resetMenuItems, 400);
  }
  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      if (mobileMenu.classList.contains('is-open')) closeMenu(); else openMenu();
    });
  }
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('is-open')) closeMenu();
  });

  /* ============================================================
     TEXT TRACE - char cascade
     ============================================================ */
  var traceTargets = document.querySelectorAll('[data-anim="text-trace"]');
  traceTargets.forEach(function (el) {
    var hasInlineChildren = Array.prototype.some.call(el.childNodes, function (n) { return n.nodeType === 1; });
    if (hasInlineChildren) { return; }

    var traceColor = getComputedStyle(el).color;
    el.style.setProperty('--trace-color', traceColor);

    var rawText = el.textContent.trim();
    el.textContent = '';
    var chars = [];
    rawText.split(/(\s+)/).forEach(function (tok) {
      if (tok.length === 0) return;
      if (/^\s+$/.test(tok)) { el.appendChild(document.createTextNode(' ')); return; }
      var word = document.createElement('span');
      word.className = 'trace-word';
      for (var i = 0; i < tok.length; i++) {
        var span = document.createElement('span');
        span.className = 'trace-char';
        span.textContent = tok[i];
        word.appendChild(span);
        chars.push(span);
      }
      el.appendChild(word);
    });
    if (chars.length === 0) return;

    var staggerMs = parseInt(el.dataset.traceStaggerMs, 10) || 32;
    var durationMs = parseInt(el.dataset.traceDurationMs, 10) || 600;
    if (prefersReduced) { return; }
    chars.forEach(function (c) { c.style.setProperty('--trace-duration', durationMs + 'ms'); });

    var triggered = false;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !triggered) {
          triggered = true;
          io.disconnect();
          chars.forEach(function (char, i) {
            char.style.setProperty('--trace-delay', (i * staggerMs) + 'ms');
            char.classList.add('is-animating');
          });
        }
      });
    }, { threshold: 0.1 });
    io.observe(el);
  });

  /* ============================================================
     HERO CURVE - line draw
     ============================================================ */
  var curvePaths = document.querySelectorAll('.hero-curve-path');
  var canAnimateCurve = hasGSAP && hasST && !prefersReduced;
  curvePaths.forEach(function (path) {
    var len;
    try { len = path.getTotalLength(); } catch (e) { len = 1100; }
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = canAnimateCurve ? len : 0;
  });

  /* ============================================================
     HERO TITLE - slide-up char reveal (split DOM, preserva o accent)
     ============================================================ */
  var slideTitle = document.querySelector('[data-anim="hero-slideup"]');
  var slideChars = [];
  var accentEl = null;

  function splitToChars(text, acc) {
    var frag = document.createDocumentFragment();
    text.split(/(\s+)/).forEach(function (tok) {
      if (tok.length === 0) return;
      if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
      var word = document.createElement('span');
      word.className = 'slideup-word';
      for (var i = 0; i < tok.length; i++) {
        var c = document.createElement('span');
        c.className = 'slideup-char';
        c.textContent = tok[i];
        word.appendChild(c);
        acc.push(c);
      }
      frag.appendChild(word);
    });
    return frag;
  }

  if (slideTitle) {
    accentEl = slideTitle.querySelector('.hero-headline-accent');
    var srcNodes = Array.prototype.slice.call(slideTitle.childNodes);
    slideTitle.textContent = '';
    srcNodes.forEach(function (node) {
      if (node.nodeType === 3) {
        slideTitle.appendChild(splitToChars(node.textContent, slideChars));
      } else if (node.nodeType === 1 && node.tagName === 'BR') {
        slideTitle.appendChild(node);
      } else if (node.nodeType === 1) {
        var innerTxt = node.textContent;
        node.textContent = '';
        node.appendChild(splitToChars(innerTxt, slideChars));
        slideTitle.appendChild(node);
      } else {
        slideTitle.appendChild(node);
      }
    });
  }

  /* Fallback (sem GSAP / reduced motion): titulo e sublinhado visiveis */
  if (!canAnimateCurve) {
    if (slideTitle) { slideTitle.style.opacity = '1'; }
    if (accentEl) { accentEl.classList.add('is-underlined'); }
  }

  /* ============================================================
     ENTRANCE ANIMATIONS
     ============================================================ */
  if (hasGSAP && hasST && !prefersReduced) {

    /* Hero timeline: eyebrow -> marca + curva -> titulo slide-up -> sublinhado -> resto */
    if (slideTitle) { gsap.set(slideTitle, { opacity: 1 }); }
    if (slideChars.length) { gsap.set(slideChars, { yPercent: 110, opacity: 0 }); }

    var heroTL = gsap.timeline({ defaults: { ease: 'power2.out', duration: 1.0 } })
      .to('[data-anim="hero-eyebrow"]', { opacity: 1, y: 0 })
      .to('[data-anim="hero-mark"]', { opacity: 1, y: 0 }, '-=0.65')
      .addLabel('markSettled')
      .to('.hero-curve-path', { strokeDashoffset: 0, duration: 1.15, ease: 'power1.inOut', stagger: 0.14 }, 'markSettled')
      .to(slideChars, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.015 }, 'markSettled+=0.15')
      .to('[data-anim="hero-fade"]', { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, 'markSettled+=1.0')
      .add(function () { if (accentEl) { accentEl.classList.add('is-underlined'); } }, 'markSettled+=2.2');

    /* Watchdog de entrada: o conteudo acima da dobra (eyebrow, marca, titulo, CTA e textos
       do hero) so fica visivel quando este timeline conclui. Se ele nao terminar dentro do
       orcamento - GSAP carregado em parte, stall severo de main-thread - forca o estado final
       para nunca deixar componentes em branco. Acima da duracao natural (~3.8s) do timeline,
       portanto so atua em falha; quando tudo roda normal este callback e inofensivo. */
    window.setTimeout(function () {
      if (heroTL.progress() < 1) {
        heroTL.progress(1);
        if (accentEl) { accentEl.classList.add('is-underlined'); }
      }
    }, 4200);

    /* Generic scroll reveal with soft blur */
    function reveal(selector, vars) {
      gsap.utils.toArray(selector).forEach(function (el) {
        gsap.fromTo(el,
          { opacity: 0, filter: 'blur(3px)' },
          {
            opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)',
            duration: 0.7, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
            ...(vars || {})
          });
      });
    }

    reveal('[data-anim="about-image"]');
    reveal('[data-anim="about-text"]');
    reveal('[data-anim="section-title"]');
    reveal('[data-anim="diff-quote"]');
    reveal('[data-anim="loc-map"]');
    reveal('[data-anim="final-cta"]');

    /* Staggered card groups */
    gsap.utils.toArray('.bento, .method, .blog').forEach(function (group) {
      var cards = group.querySelectorAll('[data-anim="service-card"]');
      ScrollTrigger.batch(cards, {
        start: 'top 88%',
        onEnter: function (batch) {
          gsap.fromTo(batch,
            { opacity: 0, y: 28, filter: 'blur(3px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.65, ease: 'power3.out', stagger: 0.08, overwrite: true });
        }
      });
    });
  }

  /* ============================================================
     HERO TITLE - bow (sorriso) + tilt 3D seguindo o ponteiro
     A marca, o "Advocacia" e as duas linhas azuis tiltam como um so.
     ============================================================ */
  (function () {
    var stage = document.querySelector('.hero-title-stage');
    var tilt = document.querySelector('.hero-title-tilt');
    var titleEl = document.querySelector('[data-curve-title]');
    if (!titleEl) return;

    /* fragmenta o titulo em letras */
    var raw = titleEl.textContent;
    titleEl.textContent = '';
    var chars = [];
    for (var i = 0; i < raw.length; i++) {
      var s = document.createElement('span');
      s.className = 'curve-char';
      /* espaco vira nbsp: inline-block colapsa whitespace e juntaria as palavras */
      s.textContent = raw[i] === ' ' ? ' ' : raw[i];
      titleEl.appendChild(s);
      chars.push(s);
    }

    /* Curvatura simetrica so na BASE: os topos ficam todos na mesma linha
       (origem no topo, via CSS) e cada letra estica para baixo via scaleY.
       Extensao da base = amp*(1 - t^2): maxima no centro, zero nas bordas.
       O bow e forma estatica (nao animacao): mantido mesmo em reduced-motion. */
    function applyBow() {
      if (!chars.length) return;
      /* se quebrou em mais de uma linha (mobile estreito), achata para nao distorcer */
      var top0 = chars[0].offsetTop, wrapped = false;
      for (var k = 0; k < chars.length; k++) {
        if (Math.abs(chars[k].offsetTop - top0) > 4) { wrapped = true; break; }
      }
      if (wrapped) { chars.forEach(function (c) { c.style.transform = ''; }); return; }
      var w = titleEl.offsetWidth || 1;
      var first = chars[0], last = chars[chars.length - 1];
      var firstCx = first.offsetLeft + first.offsetWidth / 2;
      var lastCx = last.offsetLeft + last.offsetWidth / 2;
      var span = (lastCx - firstCx) || 1;
      var amp = Math.max(8, Math.min(18, w * 0.018));
      chars.forEach(function (c) {
        var cx = c.offsetLeft + c.offsetWidth / 2;
        var t = ((cx - firstCx) / span) * 2 - 1;   /* -1 borda esq, +1 borda dir */
        var stretch = amp * (1 - t * t);            /* quanto a base desce (px) */
        var h = c.offsetHeight || 1;
        var sy = 1 + stretch / h;                   /* topo fixo, base estica */
        c.style.transform = 'scaleY(' + sy.toFixed(4) + ')';
      });
    }
    applyBow();
    window.addEventListener('resize', applyBow);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(applyBow); }

    /* Tilt 3D: so desktop com mouse fino e sem reduced-motion (touch usa idle no CSS) */
    if (!stage || !tilt || prefersReduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    /* EASE_MOVE acompanha o cursor; EASE_RETURN (mais lento) traz de volta ao repouso */
    var MAX = 6, EASE_MOVE = 0.12, EASE_RETURN = 0.045;
    var curRx = 0, curRy = 0, tgtRx = 0, tgtRy = 0, ease = EASE_MOVE, raf = null;

    function frame() {
      curRx += (tgtRx - curRx) * ease;
      curRy += (tgtRy - curRy) * ease;
      if (Math.abs(tgtRx - curRx) < 0.01 && Math.abs(tgtRy - curRy) < 0.01) {
        curRx = tgtRx; curRy = tgtRy; raf = null;
        tilt.style.transform = (curRx === 0 && curRy === 0)
          ? '' : 'rotateX(' + curRx + 'deg) rotateY(' + curRy + 'deg)';
        return;
      }
      tilt.style.transform = 'rotateX(' + curRx.toFixed(3) + 'deg) rotateY(' + curRy.toFixed(3) + 'deg)';
      raf = window.requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = window.requestAnimationFrame(frame); }

    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      var nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      var ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      tgtRy = nx * MAX;    /* rotateY segue o eixo horizontal do cursor */
      tgtRx = -ny * MAX;   /* rotateX invertido no eixo vertical */
      ease = EASE_MOVE;
      kick();
    });
    stage.addEventListener('pointerleave', function () { tgtRx = 0; tgtRy = 0; ease = EASE_RETURN; kick(); });
  })();

  /* ============================================================
     WHATSAPP mini-FAQ chat (desktop: hover na FAB + teaser 10s)
     ============================================================ */
  var waWidget = document.getElementById('waWidget');
  var waFab = document.getElementById('whatsappFab');
  if (waWidget) {
    var waThread = document.getElementById('waThread');
    var waQuick = document.getElementById('waQuick');
    var waScroll = document.getElementById('waScroll');
    var waMsgs = [waWidget.dataset.msg1, waWidget.dataset.msg2, waWidget.dataset.msg3].filter(Boolean);
    var waWelcome = waMsgs.length ? waMsgs[Math.floor(Math.random() * waMsgs.length)] : 'Ola! Como posso ajudar?';
    var waReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var waFaqs = [];
    Array.prototype.forEach.call(document.querySelectorAll('#faqList .faq-item'), function (it) {
      var q = it.querySelector('summary span');
      var a = it.querySelector('.faq-a p');
      if (q && a) waFaqs.push({ q: q.textContent.trim(), a: a.textContent.trim(), used: false });
    });
    if (waFaqs.length === 0 && waWidget.dataset.faqs) {
      try {
        JSON.parse(waWidget.dataset.faqs).forEach(function (f) {
          if (f && f.q && f.a) waFaqs.push({ q: String(f.q), a: String(f.a), used: false });
        });
      } catch (e) { /* data-faqs invalido: degrada para saudacao + CTA */ }
    }

    function waScrollBottom() { if (waScroll) waScroll.scrollTop = waScroll.scrollHeight; }
    function waScrollToEl(el) {
      if (!waScroll || !el) return;
      var top = el.getBoundingClientRect().top - waScroll.getBoundingClientRect().top + waScroll.scrollTop;
      waScroll.scrollTop = Math.max(0, top - 8);
    }
    function waBubble(side, text) {
      var b = document.createElement('div');
      b.className = 'wa-bubble wa-bubble--' + side;
      b.textContent = text;
      if (waThread) waThread.appendChild(b);
      waScrollBottom();
      return b;
    }
    function waTypingBubble() {
      var b = document.createElement('div');
      b.className = 'wa-bubble wa-bubble--in wa-bubble--typing';
      b.innerHTML = '<span class="wa-dots"><span></span><span></span><span></span></span>';
      if (waThread) waThread.appendChild(b);
      waScrollBottom();
      return b;
    }
    function waSay(text, cb) {
      if (waReduced) { waBubble('in', text); if (cb) cb(); return; }
      var t = waTypingBubble();
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); waBubble('in', text); if (cb) cb(); }, 750);
    }
    function waRenderChips() {
      if (!waQuick) return;
      waQuick.innerHTML = '';
      var remaining = 0;
      waFaqs.forEach(function (f) {
        if (f.used) return;
        remaining++;
        var c = document.createElement('button');
        c.type = 'button';
        c.className = 'wa-chip';
        c.textContent = f.q;
        c.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          waPinned = true;
          f.used = true;
          var qb = waBubble('out', f.q);
          waQuick.innerHTML = '';
          waSay(f.a, function () { waRenderChips(); waScrollToEl(qb); });
        });
        waQuick.appendChild(c);
      });
      if (remaining === 0) {
        var p = document.createElement('p');
        p.className = 'wa-quick-end';
        p.textContent = waWidget.dataset.end || 'Fale com a gente no WhatsApp.';
        waQuick.appendChild(p);
      }
      waScrollBottom();
    }

    var waBuilt = false;
    function waBuildChat() { if (waBuilt) return; waBuilt = true; waSay(waWelcome, waRenderChips); }

    var waTeaser = document.getElementById('waTeaser');
    var waTeaserOpen = document.getElementById('waTeaserOpen');
    var waTeaserClose = document.getElementById('waTeaserClose');
    var waCanHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var waOverFab = false, waOverPanel = false, waCloseT = null, waReopenT = null, waDismissed = false, waPinned = false, waReady = false, waTimerStarted = false;
    var WA_TEASER_DELAY = parseInt(waWidget.dataset.teaserDelay, 10) || 10000;

    function waFabVisible() { return !waFab || waFab.classList.contains('is-visible'); }
    function waChatOpen() { return waWidget.classList.contains('is-open'); }
    function waSyncTeaser() {
      if (!waTeaser) return;
      if (waReady && !waDismissed && waFabVisible() && !waChatOpen()) waTeaser.classList.add('is-shown');
      else waTeaser.classList.remove('is-shown');
    }
    function waHideTeaser() { if (waTeaser) waTeaser.classList.remove('is-shown'); }
    function waStartTimer() {
      if (waTimerStarted || waDismissed || !waFabVisible()) return;
      waTimerStarted = true;
      setTimeout(function () { waReady = true; waSyncTeaser(); }, WA_TEASER_DELAY);
    }
    function waOpen() {
      if (waDismissed || !waFabVisible()) return;
      waReady = true; waHideTeaser();
      waWidget.classList.add('is-open');
      waBuildChat();
    }
    function waBackToTeaser() { waWidget.classList.remove('is-open'); waPinned = false; waSyncTeaser(); }
    function waDismiss() {
      clearTimeout(waReopenT); waReopenT = null;
      waDismissed = true; waPinned = false;
      waWidget.classList.remove('is-open'); waHideTeaser();
    }
    function waScheduleClose() {
      clearTimeout(waCloseT);
      waCloseT = setTimeout(function () {
        if (!waOverFab && !waOverPanel && !waPinned) waBackToTeaser();
      }, 260);
    }

    var waCloseBtn = document.getElementById('waClose');
    if (waCloseBtn) waCloseBtn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); waDismiss(); });
    if (waTeaserOpen) waTeaserOpen.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); waPinned = true; waOpen(); });
    if (waTeaserClose) waTeaserClose.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); waDismiss(); });

    if (waCanHover) {
      if (waFab) {
        waFab.addEventListener('pointerenter', function () {
          waOverFab = true;
          clearTimeout(waCloseT);
          if (waDismissed) {
            waReopenT = setTimeout(function () { waDismissed = false; waOpen(); }, 300);
          } else {
            waOpen();
          }
        });
        waFab.addEventListener('pointerleave', function () {
          waOverFab = false;
          clearTimeout(waReopenT); waReopenT = null;
          waScheduleClose();
        });
      }
      waWidget.addEventListener('pointerenter', function () { waOverPanel = true; clearTimeout(waCloseT); });
      waWidget.addEventListener('pointerleave', function () { waOverPanel = false; waScheduleClose(); });
      document.addEventListener('click', function (e) {
        if (!waChatOpen()) return;
        if (waWidget.contains(e.target) || (waFab && waFab.contains(e.target)) || (waTeaser && waTeaser.contains(e.target))) return;
        waBackToTeaser();
      });
    }

    window.addEventListener('scroll', function () { waStartTimer(); waSyncTeaser(); }, { passive: true });
    waStartTimer();
    waSyncTeaser();
  }

})();

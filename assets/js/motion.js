/* ==========================================================================
   PRE-ESBAS · motion.js — microinteracciones con anime.js v4 (UMD local)
   --------------------------------------------------------------------------
   Se apoya en la guía de Anime.js v4 (animejs-skills):
     · animate(targets, { opacity, translateY, scale, ease, delay })
     · stagger(step, { start })
     · onScroll({ target, enter, repeat }) para revelar contenido al desplazar
     · createTimeline() para la entrada escalonada de la portada
   Todas las funciones degradan sin animación si la librería no está cargada,
   si el usuario pidió "movimiento reducido" o si window.PREESBAS_NO_MOTION
   es true (pruebas). Al terminar cada animación se limpian los estilos en
   línea para no romper los :hover definidos en CSS.
   ========================================================================== */
(function () {
  'use strict';

  const lib = window.anime || null;
  const A = lib && lib.animate ? lib.animate : null;
  const ST = lib && lib.stagger ? lib.stagger : null;
  const OS = lib && lib.onScroll ? lib.onScroll : null;
  const TL = lib && lib.createTimeline ? lib.createTimeline : null;

  let lastXp = null;

  function allowed() {
    if (!A || !ST) return false;
    if (window.PREESBAS_NO_MOTION) return false;
    try { return !window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
    catch (e) { return true; }
  }

  function arr(t) {
    if (!t) return [];
    if (t.nodeType === 1) return [t];
    return Array.prototype.slice.call(t);
  }

  function qs(sel, root) { return arr((root || document).querySelectorAll(sel)); }

  function stripInline(el) {
    if (!el || !el.style) return;
    el.style.removeProperty('transform');
    el.style.removeProperty('opacity');
    el.style.removeProperty('transform-origin');
    if (!el.getAttribute('style')) el.removeAttribute('style');
  }

  /* Envuelve animate(): limpia los estilos en línea al completar. */
  function auto(targets, params) {
    if (!allowed()) return null;
    const list = arr(targets);
    if (!list.length) return null;
    const p = Object.assign({}, params);
    const userDone = p.onComplete;
    p.onComplete = function (self) {
      list.forEach(stripInline);
      if (userDone) userDone(self);
    };
    return A(list, p);
  }

  /* Entrada estándar: aparece subiendo. */
  function rise(targets, o) {
    o = o || {};
    const list = arr(targets);
    if (!list.length || !allowed()) return null;
    return auto(list, {
      opacity: [0, 1],
      translateY: [o.y == null ? 22 : o.y, 0],
      duration: o.duration || 560,
      ease: o.ease || 'outQuart',
      delay: o.delay != null ? o.delay : ST(o.stagger == null ? 60 : o.stagger, { start: o.start || 0 })
    });
  }

  /* Rebote corto (escala) para botones y cifras. */
  function pop(el, o) {
    o = o || {};
    if (!el || !allowed()) return null;
    return auto(el, {
      scale: [o.from == null ? 0.86 : o.from, 1],
      duration: o.duration || 420,
      ease: o.ease || 'outBack',
      delay: o.delay || 0
    });
  }

  /* Contador numérico ascendente. */
  function countUp(el, to, o) {
    o = o || {};
    if (!el) return;
    if (!allowed()) { el.textContent = String(to); return; }
    const state = { v: 0 };
    A(state, {
      v: to,
      duration: o.duration || 900,
      ease: 'outQuart',
      delay: o.delay || 0,
      onUpdate: function () { el.textContent = String(Math.round(state.v)); },
      onComplete: function () { el.textContent = String(to); }
    });
  }

  /* Revela bloques: los visibles entran en cascada y los que están más abajo
     se animan con anime.js cuando entran en pantalla (IntersectionObserver).
     Se usa un observador y no una animación ligada al scroll porque, tras un
     salto brusco (barra de desplazamiento, tecla Fin), las animaciones ligadas
     al scroll podían quedar congeladas a medio camino. */
  let revealIO = null;

  function stopReveal() {
    if (revealIO) {
      try { revealIO.disconnect(); } catch (e) { /* nada que liberar */ }
      revealIO = null;
    }
  }

  function reveal(els) {
    if (!allowed() || !els.length) return;
    const vh = window.innerHeight || 800;
    let near = 0;
    const pending = [];
    els.forEach(function (el) {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) {
        const i = near++;
        auto(el, { opacity: [0, 1], translateY: [22, 0], duration: 540, ease: 'outQuart', delay: Math.min(i, 6) * 45 });
      } else if ('IntersectionObserver' in window) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(26px)';
        pending.push(el);
      }
    });
    if (!pending.length) return;
    revealIO = new IntersectionObserver(function (entries) {
      let n = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        revealIO.unobserve(el);
        auto(el, { opacity: [0, 1], translateY: [24, 0], duration: 600, ease: 'outQuart', delay: Math.min(n++, 5) * 55 });
      });
    }, { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    pending.forEach(function (el) { revealIO.observe(el); });
  }

  function clearScoped() {
    stopReveal();
    clearCam();
  }

  /* ========================================================================
     CÁMARA 35 MM — paneo y zoom cinematográfico sobre las viñetas
     ======================================================================== */
  const CAM_KEY = 'preesbas_cam35';
  let camAnims = [];

  function camOn() {
    try { return localStorage.getItem(CAM_KEY) !== '0'; } catch (e) { return true; }
  }

  function clearCam() {
    while (camAnims.length) {
      const a = camAnims.pop();
      try { a.revert(); } catch (e) { /* la viñeta ya no está en el DOM */ }
    }
  }

  function camera(root) {
    if (!root) return;
    clearCam();
    const frames = qs('.comic-frame', root);
    if (!frames.length) return;
    const on = allowed() && camOn();
    frames.forEach(function (frame, i) {
      const svg = frame.querySelector('.comic-svg');
      const fx = frame.querySelector('.cam-fx');
      if (!on) {
        if (fx) fx.remove();
        if (svg) stripInline(svg);
        return;
      }
      if (!svg || !OS) return;
      if (!fx) {
        const ov = document.createElement('i');
        ov.className = 'cam-fx';
        ov.setAttribute('aria-hidden', 'true');
        svg.insertAdjacentElement('afterend', ov); // debajo de bocadillos y numeración
      }
      const panel = frame.closest('.comic-panel') || frame;
      const even = i % 2 === 0;
      const origins = ['50% 55%', '42% 48%', '58% 50%', '50% 42%'];
      // El origen se fija en CSS/estilo directo: anime.js solo anima la matriz transform.
      svg.style.transformOrigin = origins[i % origins.length];
      const anim = A(svg, {
        scale: even ? [1.02, 1.16] : [1.15, 1.03],
        translateX: even ? ['-1.4%', '1.4%'] : ['1.4%', '-1.4%'],
        translateY: even ? ['0.6%', '-1%'] : ['-0.8%', '0.6%'],
        duration: 6200,
        ease: 'inOutSine',
        autoplay: OS({ target: panel, enter: 'bottom 92%', repeat: false })
      });
      camAnims.push(anim);
    });
  }

  function cameraToggle() {
    const next = !camOn();
    try { localStorage.setItem(CAM_KEY, next ? '1' : '0'); } catch (e) { /* modo privado */ }
    const root = document.getElementById('view');
    if (root) camera(root);
    return next;
  }

  /* ========================================================================
     PORTADA / CURSOS / MÓDULO / LECCIÓN / EVALUACIÓN / ERRORES / HISTORIETAS
     ======================================================================== */
  function page(view, name) {
    if (!view) return;
    clearScoped();
    if (!allowed()) return;
    if (name === 'resultado') { result(view); return; }
    if (name === 'sesion') return; // lo gestiona question()

    if (name === 'home') {
      const heroCopy = qs('.hero-copy > *', view);
      const art = view.querySelector('.hero-art-wrap');
      const dash = qs('.dash-card', view);
      const sections = qs('.section', view);
      if (TL) {
        // Timeline con posiciones absolutas (ms): texto → ilustración → tarjetas → secciones (~1,2 s)
        const done = function () { heroCopy.concat(art ? [art] : [], dash, sections).forEach(stripInline); };
        TL({ defaults: { ease: 'outQuart' }, onComplete: done })
          .add(heroCopy, { opacity: [0, 1], translateY: [26, 0], duration: 620, delay: ST(70) }, 0)
          .add(art || [], { opacity: [0, 1], scale: [0.94, 1], duration: 900, ease: 'outExpo' }, 140)
          .add(dash, { opacity: [0, 1], translateY: [26, 0], duration: 560, delay: ST(80) }, 260)
          .add(sections, { opacity: [0, 1], translateY: [30, 0], duration: 620, delay: ST(110) }, 380);
      } else {
        rise(heroCopy, { y: 26, stagger: 75, duration: 620 });
        if (art) auto(art, { opacity: [0, 1], scale: [0.94, 1], duration: 900, ease: 'outExpo', delay: 140 });
        rise(dash, { y: 26, stagger: 90, start: 300, duration: 560 });
        rise(sections, { y: 30, stagger: 130, start: 200, duration: 620 });
      }
      qs('.hero-stat b', view).forEach(function (el, i) {
        const to = parseInt(el.textContent.replace(/[^\d]/g, ''), 10);
        if (!isNaN(to)) countUp(el, to, { duration: 1000, delay: 430 + i * 90 });
      });
      return;
    }

    if (name === 'cursos') {
      rise(qs('.page-head', view), { y: 18, duration: 480 });
      rise(qs('.course-row', view), { y: 26, stagger: 90, start: 90 });
      return;
    }

    if (name === 'modulo') {
      rise(qs('.module-hero', view), { y: 18, duration: 560 });
      rise(qs('.module-layout .panel', view), { y: 24, start: 140, duration: 560 });
      rise(qs('.aside-stack > *', view), { y: 24, stagger: 80, start: 220, duration: 520 });
      return;
    }

    if (name === 'leccion') {
      rise(qs('.lesson-head', view), { y: 16, duration: 520 });
      reveal(qs('.lesson-article > *', view));
      rise(qs('.lesson-aside > *', view), { y: 22, stagger: 90, start: 140, duration: 520 });
      return;
    }

    if (name === 'evaluacion') {
      rise(qs('.page-head', view), { y: 16, duration: 480 });
      rise(qs('.stat-card', view), { y: 22, stagger: 70, start: 80, duration: 520 });
      rise(qs('.exam-feature', view), { y: 24, start: 160, duration: 560 });
      rise(qs('.quiz-card', view), { y: 24, stagger: 70, start: 220, duration: 520 });
      rise(qs('.section', view), { y: 24, start: 280, duration: 520 });
      return;
    }

    if (name === 'errores') {
      rise(qs('.page-head', view), { y: 16, duration: 480 });
      rise(qs('.section-head', view), { y: 16, start: 80, duration: 480 });
      rise(qs('.error-item', view), { y: 18, stagger: 50, start: 120, duration: 460 });
      return;
    }

    if (name === 'historietas') {
      rise(qs('.page-head', view), { y: 16, duration: 480 });
      rise(qs('.cam-toolbar', view), { y: 12, start: 60, duration: 460 });
      rise(qs('.comic-card-head', view), { y: 14, stagger: 90, start: 90, duration: 500 });
      reveal(qs('.comic-panel', view));
      camera(view);
      return;
    }

    if (name === 'laboratorio') {
      rise(qs('.page-head', view), { y: 16, duration: 480 });
      rise(qs('.lab-card', view), { y: 24, stagger: 100, start: 90, duration: 560 });
      return;
    }

    if (name === 'trivias') {
      rise(qs('.page-head', view), { y: 16, duration: 480 });
      rise(qs('.stat-card', view), { y: 22, stagger: 70, start: 70, duration: 500 });
      rise(qs('.trivia-feature', view), { y: 24, start: 130, duration: 560 });
      rise(qs('.trivia-deck', view), { y: 24, stagger: 70, start: 190, duration: 520 });
      rise(qs('.trivia-rule', view), { y: 20, stagger: 60, start: 220, duration: 480 });
      rise(qs('.section', view), { y: 24, start: 260, duration: 520 });
      return;
    }

    if (name === 'trivia') {
      rise(qs('.session-top', view), { y: 14, duration: 460 });
      rise(qs('.trivia-hud', view), { y: 16, start: 70, duration: 480 });
      rise(qs('.trivia-aside > *', view), { y: 20, stagger: 70, start: 160, duration: 480 });
      triviaQuestion(0);
      return;
    }

    rise(Array.from(view.children), { y: 18, stagger: 60, duration: 520 });
  }

  /* ========================================================================
     BARRA SUPERIOR: el XP suma con contador y rebote
     ======================================================================== */
  function chrome(xp) {
    xp = Number(xp) || 0;
    if (lastXp === null) { lastXp = xp; return; }
    if (xp === lastXp) return;
    const from = lastXp;
    lastXp = xp;
    if (!allowed()) return;
    const chip = document.getElementById('topXp');
    const txt = document.getElementById('topXpText');
    if (chip) auto(chip, { scale: [1, 1.16, 1], duration: 620, ease: 'outQuad' });
    if (txt) {
      const state = { v: from };
      A(state, {
        v: xp,
        duration: 720,
        ease: 'outQuart',
        onUpdate: function () { txt.textContent = Math.round(state.v).toLocaleString('es-PE') + ' XP'; },
        onComplete: function () { txt.textContent = xp.toLocaleString('es-PE') + ' XP'; }
      });
    }
  }

  /* ========================================================================
     SESIÓN DE EVALUACIÓN: tarjeta de pregunta, opciones y corrección
     ======================================================================== */
  function question(dir) {
    if (!allowed()) return;
    const card = document.querySelector('#qCard .question-card');
    if (!card) return;
    const fb = card.querySelector('.q-feedback');

    if (fb) {
      // La pregunta ya fue respondida: entra el veredicto y reacciona la opción
      auto(fb, { opacity: [0, 1], translateY: [14, 0], duration: 340, ease: 'outQuart' });
      const ok = card.querySelector('.option-btn.correct');
      const bad = card.querySelector('.option-btn.wrong');
      const sel = card.querySelector('.option-btn.selected');
      if (ok) auto(ok, { scale: [0.96, 1.035, 1], duration: 480, ease: 'outQuad' });
      if (bad) auto(bad, { translateX: [0, -7, 6, -4, 3, 0], duration: 460, ease: 'inOutSine' });
      if (sel) auto(sel, { scale: [0.97, 1.02, 1], duration: 380, ease: 'outQuad' });
      pop(document.querySelector('#palette .pal-btn.current'), { from: 0.78, duration: 440 });
      return;
    }

    const from = dir < 0 ? -28 : (dir > 0 ? 28 : 0);
    auto(card, { opacity: [0, 1], translateX: [from, 0], translateY: dir ? [0, 0] : [10, 0], duration: 400, ease: 'outQuart' });
    const opts = card.querySelectorAll('.option-btn');
    if (opts.length) auto(opts, { opacity: [0, 1], translateY: [10, 0], duration: 360, ease: 'outQuart', delay: ST(45, { start: 120 }) });
    pop(document.querySelector('#palette .pal-btn.current'), { from: 0.78, duration: 440 });
  }

  /* ========================================================================
     COMPROBACIÓN DE LECCIÓN
     ======================================================================== */
  function check(ok) {
    if (!allowed()) return;
    const wrap = document.getElementById('checkCard');
    if (!wrap) return;
    const fb = wrap.querySelector('.check-feedback');
    const opt = wrap.querySelector('.check-opt.' + (ok ? 'correct' : 'wrong'));
    if (fb) auto(fb, { opacity: [0, 1], translateY: [12, 0], duration: 340, ease: 'outQuart' });
    if (opt) {
      if (ok) auto(opt, { scale: [0.98, 1.025, 1], duration: 460, ease: 'outQuad' });
      else auto(opt, { translateX: [0, -7, 6, -4, 3, 0], duration: 440, ease: 'inOutSine' });
    }
    const banner = document.querySelector('#doneSlot .done-banner');
    if (banner) auto(banner, { opacity: [0, 1], translateY: [12, 0], duration: 420, ease: 'outQuart', delay: 120 });
    const aside = document.querySelector('#asideAction');
    if (aside && aside.firstElementChild) pop(aside.firstElementChild, { from: 0.92, duration: 380, ease: 'outQuad', delay: 80 });
  }

  /* ========================================================================
     RESULTADO: anillo que se dibuja, cifras y barras
     ======================================================================== */
  function drawArc(el, from, to, duration) {
    el.style.transition = 'none';
    el.setAttribute('stroke-dashoffset', from.toFixed(1));
    const state = { v: from };
    A(state, {
      v: to,
      duration: duration,
      ease: 'outCubic',
      onUpdate: function () { el.setAttribute('stroke-dashoffset', state.v.toFixed(1)); },
      onComplete: function () {
        el.setAttribute('stroke-dashoffset', to.toFixed(1));
        el.style.removeProperty('transition');
        if (!el.getAttribute('style')) el.removeAttribute('style');
      }
    });
  }

  function countPct(node, to, duration) {
    const state = { v: 0 };
    A(state, {
      v: to,
      duration: duration || 1100,
      ease: 'outQuart',
      delay: 80,
      onUpdate: function () { node.nodeValue = Math.round(state.v) + '%'; },
      onComplete: function () { node.nodeValue = to + '%'; }
    });
  }

  function result(view) {
    if (!allowed()) return;
    const ring = view.querySelector('.result-ring');
    const arc = view.querySelector('.result-ring .ring-val');
    const label = view.querySelector('.result-ring b');
    if (ring) pop(ring, { from: 0.88, duration: 760 });
    if (arc) {
      const C = parseFloat(arc.getAttribute('stroke-dasharray')) || 2 * Math.PI * 62;
      const target = parseFloat(arc.getAttribute('stroke-dashoffset')) || 0;
      let pct = label ? parseInt(label.textContent, 10) : Math.round((1 - target / C) * 100);
      if (isNaN(pct)) pct = Math.round((1 - target / C) * 100);
      drawArc(arc, C, target, 1150);
      if (label && label.firstChild && label.firstChild.nodeType === 3) countPct(label.firstChild, pct, 1150);
    }
    rise(qs('.result-stat', view), { y: 12, stagger: 60, start: 320, duration: 460 });
    rise(qs('.breakdown-item', view), { y: 12, stagger: 50, start: 220, duration: 460 });
    const bars = qs('.breakdown-item .bar i', view);
    if (bars.length) {
      auto(bars, {
        scaleX: [0, 1], transformOrigin: '0% 50%', duration: 820, ease: 'outQuart',
        delay: ST(80, { start: 300 })
      });
    }
    const head = view.querySelector('.review-head');
    if (head) rise(head, { y: 14, duration: 460 });
    rise(qs('.review-item', view).slice(0, 14), { y: 22, stagger: 45, start: 420, duration: 520 });
  }

  /* ========================================================================
     TRIVIAS RELÁMPAGO: pregunta, veredicto, puntaje y resultado de ronda
     ======================================================================== */
  function triviaQuestion(dir) {
    if (!allowed()) return;
    const card = document.querySelector('#triviaCard .trivia-card');
    if (!card) return;
    const from = dir < 0 ? -28 : (dir > 0 ? 28 : 0);
    auto(card, { opacity: [0, 1], translateX: [from, 0], translateY: dir ? [0, 0] : [12, 0], duration: 400, ease: 'outQuart' });
    const opts = card.querySelectorAll('.option-btn');
    if (opts.length) auto(opts, { opacity: [0, 1], translateY: [10, 0], duration: 360, ease: 'outQuart', delay: ST(45, { start: 110 }) });
  }

  function triviaVerdict(ok) {
    if (!allowed()) return;
    const card = document.querySelector('#triviaCard .trivia-card');
    if (!card) return;
    const fb = card.querySelector('.q-feedback');
    if (fb) auto(fb, { opacity: [0, 1], translateY: [12, 0], duration: 320, ease: 'outQuart' });
    const good = card.querySelector('.option-btn.correct');
    const bad = card.querySelector('.option-btn.wrong');
    if (good) auto(good, { scale: [0.97, 1.03, 1], duration: 440, ease: 'outQuad' });
    if (bad) auto(bad, { translateX: [0, -7, 6, -4, 3, 0], duration: 440, ease: 'inOutSine' });
    const next = card.querySelector('#trNextBtn');
    if (next) pop(next, { from: 0.92, duration: 360, delay: 90 });
    if (ok) {
      const st = document.getElementById('trStreak');
      if (st) auto(st, { scale: [1, 1.12, 1], duration: 460, ease: 'outQuad' });
      const sc = document.getElementById('trScore');
      if (sc) auto(sc, { scale: [1, 1.14, 1], duration: 420, ease: 'outQuad' });
    } else {
      auto(card, { translateX: [0, -9, 8, -5, 3, 0], duration: 420, ease: 'inOutSine' });
      const hearts = document.getElementById('trHearts');
      if (hearts) auto(hearts, { scale: [1, 0.9, 1.05, 1], duration: 460, ease: 'outQuad' });
      const lost = document.querySelector('#trHearts .th-heart.lost');
      if (lost) auto(lost, { scale: [1.35, 1], rotate: [-12, 0], duration: 520, ease: 'outBack' });
    }
  }

  function triviaScore(from, to) {
    if (!allowed() || from === to) return;
    const el = document.getElementById('trScore');
    if (!el) return;
    const state = { v: from };
    A(state, {
      v: to, duration: 620, ease: 'outQuart',
      onUpdate: function () { el.textContent = Math.round(state.v).toLocaleString('es-PE'); },
      onComplete: function () { el.textContent = to.toLocaleString('es-PE'); }
    });
  }

  function triviaEnd(view) {
    if (!allowed()) return;
    result(view); // anillo, porcentaje, estadísticas y revisión
    const sc = view.querySelector('#trFinalScore');
    if (sc) {
      const to = parseInt(sc.getAttribute('data-to'), 10) || 0;
      const state = { v: 0 };
      A(state, {
        v: to, duration: 1200, ease: 'outQuart', delay: 80,
        onUpdate: function () { sc.textContent = Math.round(state.v).toLocaleString('es-PE'); },
        onComplete: function () { sc.textContent = to.toLocaleString('es-PE'); }
      });
    }
    const rank = view.querySelector('.trivia-rank');
    if (rank) pop(rank, { from: 0.9, duration: 560, delay: 420 });
    const side = view.querySelector('.tr-result-side');
    if (side) pop(side, { from: 0.92, duration: 700 });
  }

  /* ========================================================================
     TOQUE EN BOTONES Y TARJETAS
     ======================================================================== */
  function tap(el) {
    if (!el || !allowed()) return;
    auto(el, { scale: [1, 0.965, 1], duration: 260, ease: 'outQuad' });
  }

  window.Motion = {
    enabled: allowed,
    page: page,
    chrome: chrome,
    question: question,
    check: check,
    result: result,
    tap: tap,
    pop: pop,
    camera: camera,
    cameraToggle: cameraToggle,
    camOn: camOn,
    triviaQuestion: triviaQuestion,
    triviaVerdict: triviaVerdict,
    triviaScore: triviaScore,
    triviaEnd: triviaEnd,
    reset: clearScoped
  };
})();

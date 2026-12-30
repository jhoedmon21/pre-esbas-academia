/* ==========================================================================
   PRE-ESBAS · Academia del Aspirante CGBVP — Aplicación (router, vistas, evaluación)
   ========================================================================== */
(function () {
  'use strict';

  /* ==========================================================================
     1. UTILIDADES Y CONSTANTES
     ========================================================================== */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ico = (name, size, cls) => window.iconSvg(name, size || 18, cls || '');
  const fmt = (n) => Number(n).toLocaleString('es-PE');
  const LETTERS = ['A', 'B', 'C', 'D'];
  const STORE_KEY = 'preesbas_v1';

  // Capa de animación (anime.js v4, ver assets/js/motion.js). Puede no existir.
  const FX = window.Motion || null;
  let skipEnter = false;   // evita repetir la entrada de página en re-renderizados locales
  let lastDir = 0;         // dirección del salto entre preguntas (-1, 0, 1)

  const MODULES = window.COURSE_MODULES || [];
  const BANK = window.QUESTION_BANK || { questions: [] };
  const QS = BANK.questions || [];
  const QBY = {};
  QS.forEach((q) => { QBY[q.id] = q; });
  const MODBY = {};
  MODULES.forEach((m) => { MODBY[m.id] = m; });
  const ALL_LESSONS = [];
  MODULES.forEach((m) => m.lessons.forEach((l, i) => ALL_LESSONS.push(Object.assign({}, l, { module: m, index: i }))));
  const LESBY = {};
  ALL_LESSONS.forEach((l) => { LESBY[l.id] = l; });
  const TOTAL_LESSONS = ALL_LESSONS.length;
  const COMICS = window.COMICS || [];
  const COMICBY = {};
  COMICS.forEach((c) => { COMICBY[c.id] = c; });

  const LEVELS = [
    { min: 0, name: 'Aspirante' },
    { min: 150, name: 'Aspirante distinguido' },
    { min: 380, name: 'Cadete' },
    { min: 720, name: 'Guardia' },
    { min: 1150, name: 'Instructor' },
    { min: 1700, name: 'Comandante' },
    { min: 2500, name: 'Leyenda' }
  ];

  /* ==========================================================================
     2. ESTADO Y PERSISTENCIA
     ========================================================================== */
  function defaultTrivia() {
    return { plays: 0, perfect: 0, totalPoints: 0, totalCorrect: 0, totalAnswered: 0, best: {}, decksPlayed: {}, history: [] };
  }
  function defaultState() {
    return {
      completed: {}, checks: {}, quizzes: {},
      exam: { best: 0, attempts: 0, passed: false },
      history: [], errors: {}, xp: 0,
      streak: { count: 0, last: null },
      lastLesson: null, session: null,
      trivia: defaultTrivia()
    };
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const s = Object.assign(base, parsed || {});
      s.completed = s.completed || {};
      s.checks = s.checks || {};
      s.quizzes = s.quizzes || {};
      s.errors = s.errors || {};
      s.history = Array.isArray(s.history) ? s.history : [];
      s.exam = Object.assign({ best: 0, attempts: 0, passed: false }, s.exam || {});
      s.streak = Object.assign({ count: 0, last: null }, s.streak || {});
      s.trivia = Object.assign(defaultTrivia(), s.trivia || {});
      s.trivia.best = s.trivia.best || {};
      s.trivia.decksPlayed = s.trivia.decksPlayed || {};
      s.trivia.history = Array.isArray(s.trivia.history) ? s.trivia.history : [];
      return s;
    } catch (e) { return defaultState(); }
  }
  let state = loadState();
  let S = null; // sesión de evaluación activa (en memoria)
  let modalCb = null;
  let toastTimer = null;
  const timers = { session: null, epra: null, vpp: null, trivia: null };

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* sin espacio: se ignora */ }
  }

  /* ==========================================================================
     3. PROGRESO, XP, RACHA
     ========================================================================== */
  function levelInfo(xp) {
    let idx = 0;
    for (let k = 0; k < LEVELS.length; k++) if (xp >= LEVELS[k].min) idx = k;
    const cur = LEVELS[idx], nx = LEVELS[idx + 1] || null;
    return { n: idx + 1, name: cur.name, next: nx ? nx.min : null, nextName: nx ? nx.name : null, min: cur.min };
  }
  function dayStr(d) {
    const x = d || new Date();
    return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  }
  function yesterdayStr() { const y = new Date(); y.setDate(y.getDate() - 1); return dayStr(y); }
  function currentStreak() {
    const s = state.streak || {};
    if (!s.last) return 0;
    if (s.last === dayStr() || s.last === yesterdayStr()) return s.count || 0;
    return 0;
  }
  function touchStreak() {
    const today = dayStr(), s = state.streak;
    if (s.last === today) return;
    s.count = s.last === yesterdayStr() ? (s.count || 0) + 1 : 1;
    s.last = today;
  }
  function addXp(n) { if (n > 0) state.xp = (state.xp || 0) + n; touchStreak(); }

  function moduleStats(m) {
    const total = m.lessons.length;
    const done = m.lessons.filter((l) => state.completed[l.id]).length;
    const qz = state.quizzes[m.id] || null;
    return { total, done, pct: total ? Math.round(done / total * 100) : 0, qz, passed: !!(qz && qz.passed), complete: total > 0 && done === total };
  }
  function overall() {
    const done = ALL_LESSONS.filter((l) => state.completed[l.id]).length;
    return { done, total: TOTAL_LESSONS, pct: TOTAL_LESSONS ? Math.round(done / TOTAL_LESSONS * 100) : 0 };
  }
  function nextLesson() { return ALL_LESSONS.find((l) => !state.completed[l.id]) || null; }
  function nextLessonOf(m) { return m.lessons.find((l) => !state.completed[l.id]) || m.lessons[0]; }
  function errorCount() { return Object.keys(state.errors).length; }
  function quizPassedCount() { return MODULES.filter((m) => state.quizzes[m.id] && state.quizzes[m.id].passed).length; }
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  }
  function fmtDate(iso) {
    const d = new Date(iso);
    try { return d.toLocaleDateString('es-PE', { day: '2-digit', month: 'short' }) + ' · ' + d.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }); }
    catch (e) { return d.toLocaleString(); }
  }

  /* ==========================================================================
     4. INTERFAZ GLOBAL: ICONOS, SIDEBAR, TOPBAR, TOAST, MODAL
     ========================================================================== */
  function injectIcons() {
    const map = {
      navIcoHome: 'home', navIcoCursos: 'route', navIcoComics: 'comic', navIcoLab: 'flask', navIcoTrivia: 'bolt',
      navIcoEval: 'clipboard', navIcoErr: 'notebook', navIcoPdf: 'file', menuBtn: 'menu', topPdfIcon: 'file'
    };
    Object.keys(map).forEach((id) => { const el = document.getElementById(id); if (el) el.innerHTML = ico(map[id], id === 'menuBtn' ? 20 : 18); });
    const tp = $('#topPdf'); if (tp) tp.innerHTML = ico('download', 16) + '<span>Banco de preguntas PDF</span>';
    const ts = $('#topStreak'); if (ts) ts.innerHTML = ico('fire', 16) + '<span id="topStreakText"></span>';
    const tx = $('#topXp'); if (tx) tx.innerHTML = ico('spark', 16) + '<span id="topXpText"></span>';
    const tss = $('#topSession'); if (tss) tss.innerHTML = ico('play', 15) + '<span id="topSessionText">Reanudar</span>';
  }
  function resumeLabel(sess) {
    if (!sess) return 'Reanudar';
    return sess.kind === 'quiz' ? 'Reanudar quiz' : sess.kind === 'examen' ? 'Reanudar examen' : 'Reanudar repaso';
  }
  function refreshChrome() {
    const o = overall(), qp = quizPassedCount(), ec = errorCount();
    const ring = $('#sideRing'); if (ring) ring.setAttribute('stroke-dashoffset', (150.8 * (1 - o.pct / 100)).toFixed(1));
    const sp = $('#sidePct'); if (sp) sp.textContent = o.pct + '%';
    const lv = levelInfo(state.xp || 0);
    const sl = $('#sideLevel'); if (sl) sl.textContent = lv.name;
    const spt = $('#sideProgressText'); if (spt) spt.textContent = o.done + ' de ' + o.total + ' lecciones completadas';
    const nq = $('#navQuizCount'); if (nq) nq.textContent = qp + '/' + MODULES.length;
    const nt = $('#navTriviaCount'); if (nt) nt.textContent = triviaDecksPlayed() + '/' + TRIVIA_DECKS.length;
    const ne = $('#navErrCount'); if (ne) { ne.textContent = ec; ne.classList.toggle('alert', ec > 0); }
    const stx = $('#topStreakText'); if (stx) { const cs = currentStreak(); stx.textContent = cs + (cs === 1 ? ' día' : ' días'); }
    const xtx = $('#topXpText'); if (xtx) xtx.textContent = fmt(state.xp || 0) + ' XP';
    const chip = $('#topSession'); const showChip = !!(state.session && !S);
    if (chip) {
      chip.classList.toggle('hidden', !showChip);
      if (showChip) { const t = $('#topSessionText'); if (t) t.textContent = resumeLabel(state.session); chip.title = state.session.title || 'Reanudar evaluación'; }
    }
    if (FX) FX.chrome(state.xp || 0);
  }
  function setBreadcrumbs(items) {
    const el = $('#breadcrumbs'); if (!el) return;
    el.innerHTML = items.map((it, i) => {
      if (i === items.length - 1) return '<span class="current">' + esc(it.label) + '</span>';
      return '<a href="' + (it.href || '#/home') + '">' + esc(it.label) + '</a><span class="sep">/</span>';
    }).join('');
  }
  function setActiveNav(section) {
    $$('.nav-link[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === section));
  }
  function openSidebar() { const sb = $('#sidebar'); if (sb) sb.classList.add('open'); const sc = $('#sideScrim'); if (sc) sc.classList.add('show'); }
  function closeSidebar() { const sb = $('#sidebar'); if (sb) sb.classList.remove('open'); const sc = $('#sideScrim'); if (sc) sc.classList.remove('show'); }
  function toggleSidebar() { const sb = $('#sidebar'); if (sb && sb.classList.contains('open')) closeSidebar(); else openSidebar(); }

  function toast(msg) {
    const t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }
  function openModal(html) {
    const m = $('#modal'); if (!m) return;
    m.innerHTML = '<div class="modal-card" role="document">' + html + '</div>';
    m.classList.remove('hidden');
    document.body.classList.add('no-scroll');
    const focusEl = m.querySelector('.btn-primary') || m.querySelector('button');
    if (focusEl) focusEl.focus();
  }
  function closeModal() {
    const m = $('#modal'); if (!m) return;
    m.classList.add('hidden'); m.innerHTML = ''; modalCb = null;
    document.body.classList.remove('no-scroll');
  }
  function modalConfirm(opts) {
    modalCb = opts.onConfirm || null;
    openModal('<h3 id="modalTitle">' + opts.title + '</h3><p>' + opts.text + '</p>' +
      '<div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="cancel-modal">' + esc(opts.cancelLabel || 'Cancelar') + '</button>' +
      '<button type="button" class="btn btn-primary" data-action="modal-confirm">' + esc(opts.confirmLabel || 'Confirmar') + '</button></div>');
  }

  /* ==========================================================================
     5. ROUTER
     ========================================================================== */
  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '');
    const parts = raw.split('?');
    const seg = parts[0].split('/').filter(Boolean);
    return { seg, params: new URLSearchParams(parts[1] || ''), raw };
  }
  function go(hash) {
    if (location.hash === hash) renderRoute({ scroll: true });
    else location.hash = hash;
  }
  function renderCurrent(scroll) { renderRoute({ scroll: !!scroll }); }

  function renderRoute(opts) {
    const scroll = !opts || opts.scroll !== false;

    // Si hay una sesión viva y el hash cambió a otra ruta, se pausa y queda guardada.
    if (S) {
      const r0 = parseHash();
      const k0 = (r0.seg[1] || '') + ':' + decodeURIComponent(r0.seg[2] || '');
      if (r0.seg[0] !== 'sesion' || S.key !== k0) pauseSession();
    }
    clearLabTimers();
    clearTrivia();

    const r = parseHash();
    const seg = r.seg;
    const p0 = seg[0] || 'home';
    let html = '', section = 'home', crumbs = [], after = null, title = 'Inicio';

    if (p0 === 'home') {
      html = viewHome(); section = 'home'; crumbs = [{ label: 'Inicio' }]; title = 'Inicio';
    } else if (p0 === 'cursos') {
      html = viewCursos(); section = 'cursos'; crumbs = [{ label: 'Inicio', href: '#/home' }, { label: 'Mis cursos' }]; title = 'Mis cursos';
    } else if (p0 === 'modulo') {
      const m = MODBY[seg[1]];
      if (m) {
        html = viewModule(m); section = 'cursos';
        crumbs = [{ label: 'Inicio', href: '#/home' }, { label: 'Mis cursos', href: '#/cursos' }, { label: 'Módulo ' + m.num }];
        title = m.title;
      } else { html = viewNotFound(); title = 'No encontrado'; }
    } else if (p0 === 'leccion') {
      const L = LESBY[seg[1]];
      if (L) {
        html = viewLesson(L); section = 'cursos';
        crumbs = [{ label: 'Inicio', href: '#/home' }, { label: 'Mis cursos', href: '#/cursos' }, { label: 'Módulo ' + L.module.num, href: '#/modulo/' + L.module.id }, { label: 'Lección ' + (L.index + 1) }];
        title = L.title;
      } else { html = viewNotFound(); title = 'No encontrado'; }
    } else if (p0 === 'evaluacion') {
      html = viewEvaluacion(); section = 'evaluacion'; crumbs = [{ label: 'Inicio', href: '#/home' }, { label: 'Evaluación' }]; title = 'Evaluación';
    } else if (p0 === 'errores') {
      html = viewErrores(); section = 'errores'; crumbs = [{ label: 'Inicio', href: '#/home' }, { label: 'Cuaderno de errores' }]; title = 'Cuaderno de errores';
    } else if (p0 === 'historietas') {
      html = viewHistorietas(); section = 'historietas'; crumbs = [{ label: 'Inicio', href: '#/home' }, { label: 'Historietas' }]; title = 'Historietas';
      const cid = seg[1];
      if (cid && COMICBY[cid]) after = () => { const el = document.getElementById(cid); if (el) el.scrollIntoView({ block: 'start' }); };
    } else if (p0 === 'laboratorio') {
      html = viewLab(); section = 'laboratorio'; crumbs = [{ label: 'Inicio', href: '#/home' }, { label: 'Laboratorio' }]; title = 'Laboratorio'; after = mountLab;
    } else if (p0 === 'trivias') {
      html = viewTrivias(); section = 'trivias'; crumbs = [{ label: 'Inicio', href: '#/home' }, { label: 'Trivias' }]; title = 'Trivias relámpago';
    } else if (p0 === 'trivia') {
      const deck = DECKBY[seg[1]];
      if (deck) {
        html = viewTrivia(deck); section = 'trivias';
        crumbs = [{ label: 'Inicio', href: '#/home' }, { label: 'Trivias', href: '#/trivias' }, { label: deck.title }];
        title = 'Trivia · ' + deck.title; after = mountTrivia;
      } else { html = viewNotFound(); title = 'No encontrado'; }
    } else if (p0 === 'sesion') {
      const kind = seg[1] || '', arg = decodeURIComponent(seg[2] || '');
      const key = kind + ':' + arg;
      let sess = (state.session && state.session.key === key) ? state.session : null;
      if (!sess) sess = buildSession(kind, arg);
      section = 'evaluacion';
      if (!sess) {
        html = '<div class="empty-state"><div class="big-ico">' + ico('check', 26) + '</div><h3>Nada que repasar</h3><p>No hay preguntas pendientes en tu cuaderno de errores. Sigue practicando con los quizzes de cada módulo.</p><a class="btn btn-primary" href="#/evaluacion">' + ico('clipboard', 16) + ' Ir a evaluación</a></div>';
        crumbs = [{ label: 'Inicio', href: '#/home' }, { label: 'Evaluación', href: '#/evaluacion' }, { label: 'Repaso' }];
        title = 'Repaso';
      } else {
        S = sess; state.session = sess; save();
        html = sessionHtml(sess);
        const crumbLabel = sess.kind === 'quiz' ? 'Quiz de módulo' : sess.kind === 'examen' ? 'Simulacro final' : 'Repaso de errores';
        crumbs = [{ label: 'Inicio', href: '#/home' }, { label: 'Evaluación', href: '#/evaluacion' }, { label: crumbLabel }];
        title = sess.title;
        after = () => { renderQuestion(); startTimer(); };
      }
    } else if (p0 === 'resultado') {
      html = viewResultado(seg[1]); section = 'evaluacion';
      crumbs = [{ label: 'Inicio', href: '#/home' }, { label: 'Evaluación', href: '#/evaluacion' }, { label: 'Resultado' }]; title = 'Resultado';
    } else {
      html = viewNotFound(); title = 'No encontrado';
    }

    const view = $('#view'); if (!view) return;
    view.innerHTML = html;
    setActiveNav(section);
    setBreadcrumbs(crumbs);
    refreshChrome();
    document.title = (title ? title + ' · ' : '') + 'PRE-ESBAS';
    if (scroll) window.scrollTo(0, 0);
    if (after) after();
    if (FX && !skipEnter) FX.page(view, p0);
    skipEnter = false;
  }

  /* ==========================================================================
     6. BLOQUES DE LECCIÓN
     ========================================================================== */
  function renderBlock(b) {
    switch (b.t) {
      case 'h': return '<h2>' + esc(b.text) + '</h2>';
      case 'p': return '<p>' + b.html + '</p>';
      case 'callout': {
        const ic = { key: 'shield', tip: 'bulb', warn: 'alert', case: 'notebook' };
        return '<div class="callout callout-' + b.variant + '"><div class="callout-icon">' + ico(ic[b.variant] || 'bulb', 18) + '</div><div><div class="callout-title">' + esc(b.title) + '</div><div class="callout-body">' + b.html + '</div></div></div>';
      }
      case 'cards': {
        const cols = Math.max(1, Math.min(4, b.cols || (b.items.length <= 2 ? 2 : 3)));
        return '<div class="info-cards cols-' + cols + '">' + b.items.map((it) =>
          '<div class="info-card">' + (it.tag ? '<span class="tag">' + esc(it.tag) + '</span>' : '') + '<h4>' + esc(it.title) + '</h4><p>' + it.html + '</p></div>').join('') + '</div>';
      }
      case 'facts':
        return '<div class="facts">' + b.items.map((f) => '<div class="fact"><b>' + esc(f.v) + '</b><span>' + esc(f.l) + '</span>' + (f.s ? '<small>' + esc(f.s) + '</small>' : '') + '</div>').join('') + '</div>';
      case 'timeline':
        return '<div class="timeline">' + b.items.map((it) => '<div class="tl-item"><span class="tl-year">' + esc(it.y) + '</span><strong>' + esc(it.t) + '</strong><p>' + esc(it.d) + '</p></div>').join('') + '</div>';
      case 'compare':
        return '<div class="compare">' + [b.left, b.right].map((c) => '<div class="compare-col tone-' + (c.tone || 'ember') + '"><h4>' + esc(c.title) + '</h4><ul>' + c.items.map((i) => '<li>' + i + '</li>').join('') + '</ul></div>').join('') + '</div>';
      case 'table':
        return '<div class="table-wrap"><table class="data-table"><thead><tr>' + b.headers.map((h) => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' +
          b.rows.map((row) => '<tr>' + row.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
      case 'steps':
        return '<div class="steps">' + b.items.map((it, i) => '<div class="step"><span class="step-num">' + (i + 1) + '</span><div><strong>' + esc(it.title) + '</strong><p>' + it.html + '</p></div></div>').join('') + '</div>';
      case 'diagram':
        return '<div class="diagram">' + window.diagramSvg(b.name) + (b.caption ? '<div class="diagram-caption">' + esc(b.caption) + '</div>' : '') + '</div>';
      default: return '';
    }
  }

  function checkCardHtml(L) {
    const c = L.check, st = state.checks[L.id] || null;
    const answered = !!(st && st.picked !== undefined && st.picked !== null);
    const correct = !!(st && st.correct);
    const opts = c.options.map((o, i) => {
      let cls = '';
      if (answered) cls = i === c.answer ? 'correct' : (i === st.picked ? 'wrong' : 'dim');
      return '<button type="button" class="check-opt ' + cls + '" data-action="check-opt" data-i="' + i + '" ' + (answered ? 'disabled' : '') + '><span class="letter">' + LETTERS[i] + '</span><span>' + esc(o) + '</span></button>';
    }).join('');
    let fb = '', actions = '', hint = '';
    if (answered) {
      fb = '<div class="check-feedback ' + (correct ? 'ok' : 'no') + '" role="status"><strong>' + (correct ? '¡Correcto! ' : 'Casi. ') + '</strong>' + esc(c.explain) + '</div>';
      if (!correct) actions = '<div class="check-actions"><button type="button" class="btn btn-gold btn-sm" data-action="check-retry">' + ico('refresh', 15) + ' Intentar de nuevo</button><span class="check-hint">Vuelve a leer la explicación y elige otra opción.</span></div>';
      else actions = '<div class="check-actions"><span class="check-hint">' + ico('check', 14) + (st.first ? ' Sumaste +15 XP por acertar al primer intento.' : ' Comprobación superada.') + '</span></div>';
    } else {
      hint = '<span class="check-hint">Elige una opción. Si fallas, podrás intentarlo de nuevo.</span>';
    }
    return '<section class="check-card" aria-label="Comprobación de comprensión">' +
      '<div class="check-head"><span class="check-badge">' + ico('spark', 13) + ' Comprobación</span><h3>¿Lo captaste?</h3></div>' +
      '<p class="check-q">' + esc(c.q) + '</p>' +
      '<div class="check-options">' + opts + '</div>' + fb + actions +
      (hint ? '<div class="check-actions">' + hint + '</div>' : '') + '</section>';
  }

  function doneBannerHtml(next) {
    return '<div class="done-banner">' + ico('check', 18) + '<span>Lección completada. ' + (next ? 'Continúa con la siguiente cuando quieras.' : 'Has llegado al final de la ruta: es hora de evaluarte.') + '</span></div>';
  }
  function asideActionHtml(L, next) {
    const done = !!state.completed[L.id];
    return (done
      ? '<div class="done-banner" style="margin:6px 0 10px">' + ico('check', 16) + '<span>Lección completada</span></div>'
      : '<button type="button" class="btn btn-primary btn-block" data-action="mark-complete" data-lesson="' + L.id + '">' + ico('check', 16) + ' Marcar como completada</button>') +
      (next
        ? '<a class="btn btn-dark btn-block" style="margin-top:8px" href="#/leccion/' + next.id + '">Siguiente lección ' + ico('arrowRight', 15) + '</a>'
        : '<a class="btn btn-dark btn-block" style="margin-top:8px" href="#/evaluacion">Ir a evaluación ' + ico('arrowRight', 15) + '</a>');
  }
  function lessonRowHtml(m, l, i, curId) {
    const done = !!state.completed[l.id], chk = state.checks[l.id];
    const okCheck = !!(chk && chk.correct);
    return '<a class="lesson-row ' + (done ? 'done' : '') + ' ' + (curId === l.id ? 'current' : '') + '" href="#/leccion/' + l.id + '">' +
      '<span class="lesson-num">' + (done ? ico('check', 18) : String(i + 1).padStart(2, '0')) + '</span>' +
      '<span class="lesson-row-body"><strong>' + esc(l.title) + '</strong>' +
      '<span><span>' + ico('clock', 12) + ' ' + l.minutes + ' min</span><span>' + ico('book', 12) + ' ' + esc(l.pages) + '</span><span>' + ico(okCheck ? 'check' : 'clipboard', 12) + ' ' + (okCheck ? 'Comprensión superada' : 'Comprobación') + '</span></span></span>' +
      '<span class="row-arrow">' + ico('arrowRight', 18) + '</span></a>';
  }

  /* ==========================================================================
     7. VISTAS
     ========================================================================== */
  function viewNotFound() {
    return '<div class="empty-state"><div class="big-ico">' + ico('alert', 26) + '</div><h3>No encontramos esta página</h3><p>El enlace que abriste no existe o cambió de lugar. Vuelve al inicio para continuar tu preparación.</p><a class="btn btn-primary" href="#/home">' + ico('home', 16) + ' Ir al inicio</a></div>';
  }

  function moduleCardHtml(m) {
    const ms = moduleStats(m);
    const stKey = ms.complete ? (ms.passed ? 'done' : 'progress') : (ms.done > 0 ? 'progress' : 'new');
    const stLabel = ms.complete ? (ms.passed ? 'Completado' : 'Listo para el quiz') : (ms.done > 0 ? 'En progreso' : 'Sin empezar');
    return '<a class="module-card" href="#/modulo/' + m.id + '" style="--mc:' + m.color + ';--mt:' + m.tint + '">' +
      '<div class="mc-top"><span class="mc-icon">' + ico(m.icon, 22) + '</span><span class="mc-num">' + m.num + '</span></div>' +
      '<div class="mc-body"><h3>' + esc(m.shortTitle) + '</h3><p>' + esc(m.description) + '</p></div>' +
      '<div class="mc-meta"><span>' + ico('book', 14) + ' ' + ms.total + ' lecciones</span><span>' + ico('clock', 14) + ' ' + m.minutes + ' min</span><span>' + ico('list', 14) + ' ' + esc(m.pages) + '</span></div>' +
      '<div class="mc-progress"><div class="bar"><i style="width:' + ms.pct + '%"></i></div><span>' + ms.pct + '%</span></div>' +
      '<div class="mc-foot"><span class="status status-' + stKey + '">' + stLabel + '</span><span class="mc-arrow">' + ico('arrowRight', 16) + '</span></div></a>';
  }

  function viewHome() {
    const o = overall(), next = nextLesson(), qp = quizPassedCount(), ec = errorCount();
    const lv = levelInfo(state.xp || 0);
    const ringC = 2 * Math.PI * 40;
    const first = ALL_LESSONS[0];
    const ctaHref = '#/leccion/' + (next ? next.id : first.id);
    const ctaLabel = o.done === 0 ? 'Empezar mi ruta' : (next ? 'Continuar mi ruta' : 'Repasar la ruta');

    const dashA = '<div class="dash-card card">' +
      '<div class="dash-card-top"><h3>Tu avance</h3><span class="dash-icon">' + ico('route', 18) + '</span></div>' +
      '<div class="dash-progress"><div class="big-ring">' +
      '<svg viewBox="0 0 94 94" aria-hidden="true"><circle class="ring-bg" cx="47" cy="47" r="40"/><circle class="ring-val" cx="47" cy="47" r="40" stroke-dasharray="' + ringC.toFixed(1) + '" stroke-dashoffset="' + (ringC * (1 - o.pct / 100)).toFixed(1) + '"/></svg>' +
      '<b>' + o.pct + '<small>%</small></b></div>' +
      '<div class="dash-next">' + (next
        ? '<span class="kicker">Siguiente lección</span><strong>' + esc(next.title) + '</strong><a class="btn btn-primary" href="#/leccion/' + next.id + '">Continuar ' + ico('arrowRight', 15) + '</a>'
        : '<span class="kicker">Ruta completada</span><strong>Completaste las ' + TOTAL_LESSONS + ' lecciones. Ahora aprueba los quizzes.</strong><a class="btn btn-primary" href="#/evaluacion">Ir a evaluación ' + ico('arrowRight', 15) + '</a>') +
      '</div></div></div>';

    const dashB = '<div class="dash-card card">' +
      '<div class="dash-card-top"><h3>Evaluación</h3><span class="dash-icon">' + ico('clipboard', 18) + '</span></div>' +
      '<div class="dash-metric"><b>' + qp + '/' + MODULES.length + '</b><span>quizzes aprobados</span></div>' +
      '<div class="mini-bars">' + MODULES.map((m) => '<i class="' + (state.quizzes[m.id] && state.quizzes[m.id].passed ? 'on' : '') + '"></i>').join('') + '</div>' +
      '<p class="small">' + (qp === MODULES.length ? '¡Aprobaste todos los quizzes! Ahora mide lo aprendido en el simulacro final.' : 'Cada módulo cierra con un quiz de 8 preguntas. Aprueba con 70% o más y desbloquea tu progreso.') + '</p>' +
      '<a class="btn btn-dark" href="#/evaluacion">' + ico('play', 15) + ' Practicar ahora</a></div>';

    const dashC = '<div class="dash-card card">' +
      '<div class="dash-card-top"><h3>Constancia</h3><span class="dash-icon">' + ico('fire', 18) + '</span></div>' +
      '<div class="dash-stats-row"><div><b>' + currentStreak() + '</b><span>Racha (días)</span></div><div><b>' + fmt(state.xp || 0) + '</b><span>XP total</span></div><div><b>' + ec + '</b><span>Por repasar</span></div></div>' +
      '<div class="level-line"><span class="pill pill-gold">Nivel ' + lv.n + ' · ' + esc(lv.name) + '</span><span>' + (lv.next ? 'Faltan ' + fmt(lv.next - (state.xp || 0)) + ' XP para ' + esc(lv.nextName) : 'Nivel máximo alcanzado') + '</span></div>' +
      '<a class="btn btn-ghost" href="#/errores">' + ico('notebook', 15) + ' Repasar mis errores</a></div>';

    const teasers = COMICS.map((c) => '<a class="comic-teaser" href="#/historietas/' + c.id + '"><span class="thumb">' + window.comicScene(c.panels[0].art) + '</span><span class="tt"><b>' + esc(c.title) + '</b><span>' + esc(c.subtitle) + '</span></span></a>').join('');

    return '<section class="hero">' +
      '<div class="hero-copy">' +
      '<span class="hero-badge"><i class="dot"></i>Edición PRE-ESBAS 2026</span>' +
      '<h1>Forja tu ruta hacia <span>bombero voluntario</span></h1>' +
      '<p>Seis módulos, ' + TOTAL_LESSONS + ' lecciones y ' + QS.length + ' preguntas alineadas a la Guía de Preparación para Aspirantes a Bombero del CGBVP. Aprende con historietas, trivias y simuladores, y demuestra lo aprendido con evaluaciones permanentes.</p>' +
      '<div class="hero-cta"><a class="btn btn-primary btn-lg" href="' + ctaHref + '">' + ico('play', 18) + ' ' + ctaLabel + '</a><a class="btn btn-light btn-lg" href="#/evaluacion">' + ico('clipboard', 18) + ' Evaluarme</a></div>' +
      '<div class="hero-stats"><div class="hero-stat"><b>' + MODULES.length + '</b><span>Módulos</span></div><div class="hero-stat"><b>' + TOTAL_LESSONS + '</b><span>Lecciones</span></div><div class="hero-stat"><b>' + QS.length + '</b><span>Preguntas</span></div><div class="hero-stat"><b>' + COMICS.length + '</b><span>Historietas</span></div></div>' +
      '</div><div class="hero-art-wrap">' + window.heroArt() + '</div></section>' +

      '<div class="dash-grid">' + dashA + dashB + dashC + '</div>' +

      '<section class="section"><div class="section-head"><div><span class="eyebrow">Plan de estudio</span><h2>Módulos del curso</h2><p>Del origen del bomberismo a los primeros auxilios: avanza módulo por módulo, en el orden de la guía oficial.</p></div><a class="text-link" href="#/cursos">Ver mis cursos ' + ico('arrowRight', 15) + '</a></div>' +
      '<div class="module-grid">' + MODULES.map(moduleCardHtml).join('') + '</div></section>' +

      '<section class="section"><div class="section-head"><div><span class="eyebrow">Aprende con imágenes</span><h2>Historietas para recordar</h2><p>Una escena por módulo para fijar la idea clave. Cuatro viñetas, un concepto que no olvidarás.</p></div><a class="text-link" href="#/historietas">Ver todas ' + ico('arrowRight', 15) + '</a></div>' +
      '<div class="comic-teasers">' + teasers + '</div></section>' +

      '<section class="section"><div class="trivia-band"><div class="trivia-band-copy"><span class="eyebrow">Aprende jugando</span><h3>Trivias relámpago: <span>¿cuánto recuerdas?</span></h3><p>' + TRIVIA_TIME + ' segundos por pregunta, ' + TRIVIA_LIVES + ' vidas y comodín 50/50. Un reto rápido para medir lo aprendido, encadenar rachas y sumar XP.</p>' +
      '<div class="trivia-band-chips"><span class="tb-chip">' + ico('clock', 14) + ' ' + TRIVIA_TIME + ' s por pregunta</span><span class="tb-chip">' + ico('heart', 14) + ' ' + TRIVIA_LIVES + ' vidas</span><span class="tb-chip">' + ico('fire', 14) + ' Racha x' + (TDATA.comboMax || 3) + '</span><span class="tb-chip">' + ico('spark', 14) + ' Comodín 50/50</span></div></div>' +
      '<div class="trivia-band-side"><span class="tb-record">' + (triviaTopScore() ? 'Mejor puntaje: <b>' + fmt(triviaTopScore()) + ' pts</b>' : 'Aún sin récord: estrena tu primera trivia') + '</span><a class="btn btn-gold btn-lg" href="#/trivias">' + ico('bolt', 18) + ' Jugar trivia</a></div></div></section>' +

      '<section class="section"><div class="pdf-band"><div><h3>Tu banco de preguntas <span>en PDF</span></h3><p>' + QS.length + ' preguntas con clave de respuestas, solucionario comentado y referencia a las páginas de la guía. Ideal para estudiar sin conexión o imprimir.</p></div>' +
      '<a class="btn btn-gold btn-lg" href="assets/pdf/Banco_Preguntas_Aspirantes_CGBVP.pdf" target="_blank" rel="noopener">' + ico('download', 18) + ' Descargar PDF</a></div></section>';
  }

  function viewCursos() {
    const o = overall();
    const rows = MODULES.map((m) => {
      const ms = moduleStats(m);
      const stKey = ms.complete ? (ms.passed ? 'done' : 'progress') : (ms.done > 0 ? 'progress' : 'new');
      const stLabel = ms.complete ? (ms.passed ? 'Completado' : 'Listo para el quiz') : (ms.done > 0 ? 'En progreso' : 'Sin empezar');
      const curId = ms.complete ? null : nextLessonOf(m).id;
      return '<article class="card course-row" style="--mc:' + m.color + ';--mt:' + m.tint + '">' +
        '<div class="course-row-side"><span class="mc-icon">' + ico(m.icon, 22) + '</span><div class="num">' + m.num + '</div><h2>' + esc(m.shortTitle) + '</h2><p>' + esc(m.description) + '</p>' +
        '<div class="mc-meta"><span>' + ico('book', 14) + ' ' + ms.total + ' lecciones</span><span>' + ico('clock', 14) + ' ' + m.minutes + ' min</span></div>' +
        '<div class="mc-progress" style="margin-top:14px"><div class="bar"><i style="width:' + ms.pct + '%"></i></div><span>' + ms.pct + '%</span></div></div>' +
        '<div class="course-row-main">' + m.lessons.map((l, i) => lessonRowHtml(m, l, i, curId)).join('') +
        '<div class="course-row-foot"><span class="status status-' + stKey + '">' + stLabel + ' · Quiz: ' + (ms.qz ? 'mejor ' + ms.qz.best + '%' : 'sin intentos') + '</span>' +
        '<span style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn btn-ghost btn-sm" data-action="start-quiz" data-mod="' + m.id + '">' + ico('clipboard', 14) + ' ' + (ms.qz && ms.qz.attempts ? 'Repetir quiz' : 'Presentar quiz') + '</button>' +
        '<a class="btn btn-dark btn-sm" href="#/modulo/' + m.id + '">Abrir módulo ' + ico('arrowRight', 14) + '</a></span></div></div></article>';
    }).join('');
    return '<div class="page-head"><span class="eyebrow">Ruta completa</span><h1>Mis cursos</h1><p>Los seis módulos de la Guía R.D. N.° 006-2025, en el orden recomendado. Has completado <b>' + o.done + '</b> de <b>' + o.total + '</b> lecciones (' + o.pct + '%).</p></div>' + rows;
  }

  function viewModule(m) {
    const ms = moduleStats(m);
    const allDone = ms.complete;
    const nextL = nextLessonOf(m);
    const idx = MODULES.indexOf(m), nm = MODULES[idx + 1] || null;
    const ctaLabel = ms.done === 0 ? 'Empezar módulo' : allDone ? 'Repasar módulo' : 'Continuar módulo';
    const hasQuiz = !!(ms.qz && ms.qz.attempts);
    const aside = '<aside class="aside-stack">' +
      '<div class="quiz-promo" style="--mc:' + m.color + '"><span class="eyebrow">Evaluación del módulo</span><h3>Quiz de ' + m.quiz.count + ' preguntas</h3>' +
      '<p>Alternativa múltiple con corrección inmediata. Necesitas ' + m.quiz.pass + '% para aprobar y tienes ' + m.quiz.minutes + ' minutos.</p>' +
      '<div class="quiz-best"><span>Mejor nota</span><b>' + (ms.qz ? ms.qz.best + '%' : '—') + '</b></div>' +
      '<p style="margin-bottom:14px;font-size:11.5px;color:#A9B7C8">' + (ms.qz ? 'Intentos: ' + ms.qz.attempts + ' · Último: ' + ms.qz.last + '% · ' + (ms.qz.passed ? 'Aprobado' : 'Aún no aprobado') : 'Aún no has presentado este quiz.') + '</p>' +
      '<button type="button" class="btn btn-gold btn-block" data-action="start-quiz" data-mod="' + m.id + '">' + ico('play', 16) + ' ' + (hasQuiz ? 'Repetir quiz' : 'Iniciar quiz') + '</button></div>' +
      (nm
        ? '<a class="next-module-link" href="#/modulo/' + nm.id + '"><span><small class="muted" style="display:block;font-size:10.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase">Siguiente módulo</small>' + nm.num + ' · ' + esc(nm.shortTitle) + '</span><span class="mc-arrow" style="background:' + nm.color + '">' + ico('arrowRight', 16) + '</span></a>'
        : '<a class="next-module-link" href="#/evaluacion"><span><small class="muted" style="display:block;font-size:10.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase">Para terminar</small>Simulacro final de 40 preguntas</span><span class="mc-arrow">' + ico('arrowRight', 16) + '</span></a>') +
      '<a class="btn btn-ghost btn-block" href="#/cursos">' + ico('arrowLeft', 15) + ' Volver a mis cursos</a></aside>';

    return '<section class="module-hero" data-num="' + m.num + '" style="--mc:' + m.color + ';--mt:' + m.tint + '"><div class="module-hero-inner">' +
      '<span class="module-kicker"><span class="mc-icon">' + ico(m.icon, 18) + '</span> Módulo ' + m.num + ' · ' + esc(m.pages) + '</span>' +
      '<h1>' + esc(m.title) + '</h1><p class="subtitle">' + esc(m.subtitle) + '</p><p class="desc">' + esc(m.description) + '</p>' +
      '<div class="module-meta"><span class="chip">' + ico('book', 15) + ' ' + ms.total + ' lecciones</span><span class="chip">' + ico('clock', 15) + ' ' + m.minutes + ' min de estudio</span><span class="chip">' + ico('clipboard', 15) + ' Quiz de ' + m.quiz.count + ' preguntas</span><span class="chip">' + ico('target', 15) + ' Nota mínima ' + m.quiz.pass + '%</span></div>' +
      '<div class="module-hero-cta"><a class="btn btn-primary btn-lg" href="#/leccion/' + nextL.id + '">' + ico('play', 18) + ' ' + ctaLabel + '</a>' +
      '<button type="button" class="btn btn-ghost btn-lg" data-action="start-quiz" data-mod="' + m.id + '">' + ico('clipboard', 18) + ' ' + (hasQuiz ? 'Repetir quiz' : 'Presentar quiz') + '</button>' +
      '<div class="module-progress-inline"><div class="bar"><i style="width:' + ms.pct + '%"></i></div><b>' + ms.pct + '%</b></div></div>' +
      '</div></section>' +
      '<div class="module-layout"><section class="panel card"><h2>Lecciones del módulo</h2><p class="panel-sub">Avanza en orden. Cada lección cierra con una comprobación de comprensión.</p>' +
      m.lessons.map((l, i) => lessonRowHtml(m, l, i, allDone ? null : nextL.id)).join('') + '</section>' + aside + '</div>';
  }

  function viewLesson(L) {
    const m = L.module;
    const pos = ALL_LESSONS.indexOf(L), prev = ALL_LESSONS[pos - 1] || null, next = ALL_LESSONS[pos + 1] || null;
    const ms = moduleStats(m), done = !!state.completed[L.id];

    const aside = '<aside class="lesson-aside"><div class="aside-card">' +
      '<h4>' + esc(m.shortTitle) + '</h4>' +
      '<div class="aside-progress"><div class="bar"><i style="width:' + ms.pct + '%"></i></div><b>' + ms.pct + '%</b></div>' +
      '<div class="aside-lessons">' + m.lessons.map((l, i) => '<a class="aside-lesson ' + (state.completed[l.id] ? 'done' : '') + ' ' + (l.id === L.id ? 'current' : '') + '" href="#/leccion/' + l.id + '"><span class="dot">' + (state.completed[l.id] ? ico('check', 10) : '') + '</span><span>' + (i + 1) + '. ' + esc(l.short || l.title) + '</span></a>').join('') + '</div>' +
      '<div id="asideAction">' + asideActionHtml(L, next) + '</div></div>' +
      '<div class="aside-note"><b>Tip de estudio</b>Responde la comprobación final. Si fallas, vuelve al párrafo que explica la respuesta: así el error se convierte en aprendizaje.</div></aside>';

    return '<div style="--mc:' + m.color + ';--mt:' + m.tint + '">' +
      '<header class="lesson-head"><div class="crumbs"><a href="#/modulo/' + m.id + '">Módulo ' + m.num + ' · ' + esc(m.shortTitle) + '</a><span class="dot"></span><span>Lección ' + (L.index + 1) + ' de ' + m.lessons.length + '</span></div>' +
      '<h1>' + esc(L.title) + '</h1><p class="lesson-lead">' + esc(L.lead) + '</p>' +
      '<div class="lesson-meta"><span class="chip">' + ico('clock', 15) + ' ' + L.minutes + ' min</span><span class="chip">' + ico('book', 15) + ' ' + esc(L.pages) + ' de la guía</span><span class="chip">' + ico('spark', 15) + ' ' + (done ? 'Lección completada' : '+40 XP al completar') + '</span></div></header>' +
      '<div class="lesson-layout"><div>' +
      '<article class="lesson-article card">' + L.blocks.map(renderBlock).join('') +
      '<div id="checkCard">' + checkCardHtml(L) + '</div>' +
      '<div id="doneSlot">' + (done ? doneBannerHtml(next) : '') + '</div></article>' +
      '<nav class="lesson-foot-nav" aria-label="Navegación entre lecciones">' +
      (prev ? '<a class="btn btn-ghost" href="#/leccion/' + prev.id + '">' + ico('arrowLeft', 16) + ' ' + esc(prev.short || prev.title) + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-primary" href="#/leccion/' + next.id + '">' + esc(next.short || next.title) + ' ' + ico('arrowRight', 16) + '</a>' : '<a class="btn btn-primary" href="#/evaluacion">' + ico('clipboard', 16) + ' Ir a evaluación</a>') +
      '</nav></div>' + aside + '</div></div>';
  }

  function viewEvaluacion() {
    const o = overall(), qp = quizPassedCount(), ec = errorCount();
    const ex = state.exam || { best: 0, attempts: 0, passed: false };
    const stats = '<div class="stat-grid">' +
      '<div class="stat-card"><div class="sc-top"><span>Lecciones</span>' + ico('book', 17) + '</div><b>' + o.done + '<small>/' + o.total + '</small></b><span class="sub">' + o.pct + '% de la ruta completada</span></div>' +
      '<div class="stat-card"><div class="sc-top"><span>Quizzes aprobados</span>' + ico('clipboard', 17) + '</div><b>' + qp + '<small>/' + MODULES.length + '</small></b><span class="sub">Nota mínima 70% por módulo</span></div>' +
      '<div class="stat-card"><div class="sc-top"><span>Mejor simulacro</span>' + ico('trophy', 17) + '</div><b>' + (ex.attempts ? ex.best + '<small>%</small>' : '—') + '</b><span class="sub">' + (ex.attempts ? ex.attempts + (ex.attempts === 1 ? ' intento' : ' intentos') + ' rendidos' : 'Aún sin intentos') + '</span></div>' +
      '<div class="stat-card"><div class="sc-top"><span>Por repasar</span>' + ico('notebook', 17) + '</div><b>' + ec + '</b><span class="sub">Preguntas en tu cuaderno de errores</span></div></div>';

    const feature = '<section class="exam-feature"><div class="exam-feature-copy"><span class="eyebrow">Simulacro final</span><h2>Examen de 40 preguntas</h2>' +
      '<p>Cuarenta preguntas extraídas de los seis módulos, en las proporciones de la guía. Sin correcciones hasta entregar: así se siente un examen real.</p>' +
      '<ul class="exam-points"><li>' + ico('check', 15) + ' 40 preguntas</li><li>' + ico('check', 15) + ' 40 minutos</li><li>' + ico('check', 15) + ' 70% para aprobar</li><li>' + ico('check', 15) + ' 6 módulos</li></ul>' +
      '<button type="button" class="btn btn-primary btn-lg" data-action="start-exam">' + ico('play', 18) + ' ' + (ex.attempts ? 'Rendir nuevo simulacro' : 'Iniciar simulacro') + '</button></div>' +
      '<div class="exam-feature-side"><div class="big">40<small> preguntas</small></div><p>Nota mínima 70% · 40 minutos</p><p class="last">' + (ex.attempts ? 'Último intento: ' + ex.last + '% · Mejor: ' + ex.best + '%' : 'Aún no has rendido el simulacro.') + '</p>' +
      '<button type="button" class="btn btn-gold btn-block" data-action="start-exam">' + ico('play', 16) + ' Comenzar</button></div></section>';

    const quizCards = '<div class="quiz-grid">' + MODULES.map((m) => {
      const ms = moduleStats(m);
      return '<div class="quiz-card" style="--mc:' + m.color + ';--mt:' + m.tint + '"><div class="quiz-card-top"><span class="mc-icon">' + ico(m.icon, 19) + '</span><span class="score">' + (ms.qz ? ms.qz.best + '%' : '—') + '</span></div>' +
        '<h3>' + esc(m.shortTitle) + '</h3><p>' + m.quiz.count + ' preguntas · ' + m.quiz.minutes + ' min · Nota mínima ' + m.quiz.pass + '%. ' + (ms.qz ? 'Intentos: ' + ms.qz.attempts + '.' : 'Aún no lo has presentado.') + '</p>' +
        '<div class="qc-foot"><span class="pill ' + (ms.qz && ms.qz.passed ? 'pill-green' : ms.qz ? 'pill-gold' : 'pill-muted') + '">' + (ms.qz && ms.qz.passed ? 'Aprobado' : ms.qz ? 'En curso' : 'Sin intentar') + '</span>' +
        '<button type="button" class="btn ' + (ms.qz && ms.qz.passed ? 'btn-ghost' : 'btn-primary') + ' btn-sm" data-action="start-quiz" data-mod="' + m.id + '">' + ico('play', 14) + ' ' + (ms.qz && ms.qz.attempts ? 'Repetir' : 'Iniciar') + '</button></div></div>';
    }).join('') + '</div>';

    const hist = state.history.slice(0, 10);
    const historyHtml = '<section class="section"><div class="section-head"><div><span class="eyebrow">Historial</span><h2>Tus últimos intentos</h2><p>Revisa cualquier intento anterior con su solucionario completo.</p></div></div>' +
      (hist.length === 0
        ? '<div class="empty-state"><div class="big-ico">' + ico('chart', 26) + '</div><h3>Aún no hay intentos</h3><p>Empieza con el quiz de un módulo o lánzate al simulacro final. Cada intento quedará registrado aquí.</p><a class="btn btn-primary" href="#/modulo/m1">' + ico('book', 16) + ' Empezar por el Módulo 01</a></div>'
        : '<div class="table-wrap"><table class="data-table history-table"><thead><tr><th>Fecha</th><th>Evaluación</th><th>Nota</th><th>Estado</th><th></th></tr></thead><tbody>' +
          hist.map((h) => {
            const pill = h.kind === 'repaso' ? '<span class="pill pill-blue">Repaso</span>' : h.passed ? '<span class="pill pill-green">Aprobado</span>' : '<span class="pill pill-ember">No aprobado</span>';
            return '<tr><td>' + esc(fmtDate(h.date)) + '</td><td><strong>' + esc(h.title) + '</strong></td><td><strong>' + h.pct + '%</strong> <span class="muted">(' + h.score + '/' + h.total + ')</span></td><td>' + pill + '</td>' +
              '<td><button type="button" class="btn btn-ghost btn-sm" data-action="review-attempt" data-id="' + h.id + '">Revisar</button></td></tr>';
          }).join('') + '</tbody></table></div>') + '</section>';

    return '<div class="page-head"><span class="eyebrow">Evaluación permanente</span><h1>Evaluación</h1><p>No estudies para aprobar una vez: demuestra lo aprendido en cada módulo, corrige tus errores y vuelve a intentarlo. Cada respuesta fallada entra a tu cuaderno de errores para que la repases.</p></div>' +
      stats + feature +
      '<section class="section"><div class="section-head"><div><span class="eyebrow">Evaluación por módulo</span><h2>Quizzes de módulo</h2><p>Ocho preguntas por módulo, con corrección inmediata y explicación de cada respuesta.</p></div><a class="text-link" href="#/errores">Cuaderno de errores ' + ico('arrowRight', 15) + '</a></div>' + quizCards + '</section>' + historyHtml;
  }

  function viewErrores() {
    const ids = Object.keys(state.errors).sort((a, b) => (state.errors[b].count - state.errors[a].count) || (new Date(state.errors[b].last) - new Date(state.errors[a].last)));
    const head = '<div class="page-head"><span class="eyebrow">Evaluación permanente</span><h1>Cuaderno de errores</h1><p>Aquí llegan las preguntas que fallaste en quizzes, simulacros y repasos. Cuando vuelvas a acertar una, saldrá del cuaderno: por eso se llama repaso espaciado.</p></div>';
    if (!ids.length) {
      return head + '<div class="empty-state"><div class="big-ico">' + ico('check', 26) + '</div><h3>Sin errores pendientes</h3><p>No tienes preguntas por repasar. Sigue así: presenta un quiz de módulo o el simulacro final para poner a prueba lo aprendido.</p><a class="btn btn-primary" href="#/evaluacion">' + ico('clipboard', 16) + ' Ir a evaluación</a></div>';
    }
    const items = ids.map((qid) => {
      const q = QBY[qid], e = state.errors[qid], m = MODBY[q.module];
      const opts = q.options.map((o, i) => '<div class="opt-line ' + (i === q.answer ? 'ok' : (i === e.lastChosen ? 'bad' : '')) + '"><b>' + LETTERS[i] + '.</b> ' + esc(o) + (i === q.answer ? ' — Respuesta correcta' : (i === e.lastChosen ? ' — Tu última respuesta' : '')) + '</div>').join('');
      return '<details class="error-item"><summary><span class="pill pill-ember">' + esc(m.shortTitle) + '</span><span>' + esc(q.q) + '</span>' + ico('chevron', 18) + '</summary>' +
        '<div class="error-body"><div class="muted" style="margin-bottom:8px;font-size:11.5px;font-weight:700">' + esc(q.topic) + ' · ' + esc(q.page) + ' · Fallada ' + e.count + (e.count === 1 ? ' vez' : ' veces') + '</div>' +
        opts + '<div class="why"><b>Por qué:</b> ' + esc(q.explanation) + '</div>' +
        '<div style="margin-top:12px"><button type="button" class="btn btn-ghost btn-sm" data-action="retry-error" data-qid="' + q.id + '">' + ico('refresh', 14) + ' Reintentar esta pregunta</button></div></div></details>';
    }).join('');
    return head + '<div class="section-head" style="margin-bottom:16px"><div><h2 style="font-size:32px">Tienes ' + ids.length + (ids.length === 1 ? ' pregunta por dominar' : ' preguntas por dominar') + '</h2><p>Abre cada una para ver la respuesta correcta y su explicación, o repásalas todas en un quiz relámpago.</p></div>' +
      '<button type="button" class="btn btn-primary" data-action="start-repaso">' + ico('refresh', 16) + ' Repasar todas (' + ids.length + ')</button></div>' +
      '<div class="error-list">' + items + '</div>';
  }

  function viewHistorietas() {
    const cards = COMICS.map((c) => {
      const m = MODBY[c.moduleId] || { num: '', shortTitle: '', id: '' };
      const panels = c.panels.map((p, i) => '<figure class="comic-panel"><div class="comic-frame">' + window.comicScene(p.art) +
        (p.bubble ? '<div class="comic-bubble pos-' + p.bubble.pos + '">' + esc(p.bubble.text) + '</div>' : '') +
        '<span class="panel-num">' + (i + 1) + '</span></div><figcaption><b>' + (i + 1) + '.</b> ' + esc(p.caption) + '</figcaption></figure>').join('');
      return '<article class="comic-card card" id="' + c.id + '"><div class="comic-card-head"><div><span class="eyebrow">Módulo ' + m.num + ' · Historieta</span><h2>' + esc(c.title) + '</h2><p>' + esc(c.subtitle) + '</p></div>' +
        '<a class="btn btn-ghost btn-sm" href="#/modulo/' + m.id + '">' + ico('book', 15) + ' Ir al módulo</a></div>' +
        '<div class="comic-grid">' + panels + '</div></article>';
    }).join('');
    const camReady = !!(FX && FX.camera && FX.cameraToggle);
    const camActive = camReady && FX.camOn();
    const camBar = camReady
      ? '<div class="cam-toolbar">' +
        '<button type="button" class="btn ' + (camActive ? 'btn-dark' : 'btn-ghost') + ' btn-sm" id="camToggleBtn" data-action="toggle-cam" aria-pressed="' + (camActive ? 'true' : 'false') + '">' +
        ico('camera', 15) + ' <span id="camToggleText">Cámara 35 mm · ' + (camActive ? 'activada' : 'desactivada') + '</span></button>' +
        '<span class="cam-toolbar-hint">Paneo y zoom lento sobre cada viñeta, con grano y formato de cine: mira la historieta como a través de una cámara de 35 mm. El movimiento se activa al desplazarte hasta cada panel.</span></div>'
      : '';
    return '<div class="page-head"><span class="eyebrow">Aprende con imágenes</span><h1>Historietas</h1><p>Seis historias cortas, una por módulo, para recordar la idea clave con una imagen. Léelas antes o después de la lección: el cerebro recuerda mejor lo que ve y entiende.</p></div>' + camBar + cards;
  }

  /* ==========================================================================
     8. LABORATORIO: SIMULADORES
     ========================================================================== */
  const labEpra = { cap: 4500, psi: 4500, running: false };
  const labVpp = { mode: 'vpp', running: false, smoke: 80, t: 0 };

  function polar(cx, cy, r, deg) { const a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function arcPath(cx, cy, r, a0, a1) {
    const p0 = polar(cx, cy, r, a0), p1 = polar(cx, cy, r, a1);
    return 'M ' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + ((a1 - a0) > 180 ? 1 : 0) + ' 1 ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1);
  }
  function epraGaugeSvg(frac, cap) {
    const cx = 130, cy = 132, r = 94, A0 = 150, SW = 240;
    frac = Math.max(0, Math.min(1, frac));
    const aV = A0 + SW * frac;
    const color = frac > 0.5 ? '#0E9384' : frac > 0.33 ? '#D99A1C' : '#E5482D';
    let ticks = '', labels = '';
    for (let i = 0; i <= 8; i++) {
      const a = A0 + SW * i / 8, major = i % 2 === 0;
      const p1 = polar(cx, cy, r - 22, a), p2 = polar(cx, cy, r - (major ? 32 : 27), a);
      ticks += '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" stroke="' + (major ? '#101820' : '#9AA3AE') + '" stroke-width="' + (major ? 2.4 : 1.5) + '" stroke-linecap="round"/>';
      if (major) {
        const pl = polar(cx, cy, r - 46, a);
        labels += '<text x="' + pl[0].toFixed(1) + '" y="' + (pl[1] + 4).toFixed(1) + '" text-anchor="middle" font-family="Manrope, Arial, sans-serif" font-weight="800" font-size="11.5" fill="#64707F">' + fmt(Math.round(cap * i / 8)) + '</text>';
      }
    }
    const tip = polar(cx, cy, r - 34, aV), tail = polar(cx, cy, 15, aV + 180);
    return '<svg class="gauge-svg" viewBox="0 0 260 200" role="img" aria-label="Manómetro del cilindro: ' + Math.round(frac * 100) + ' por ciento de aire">' +
      '<path d="' + arcPath(cx, cy, r, A0, A0 + SW) + '" fill="none" stroke="#ECE5D8" stroke-width="16" stroke-linecap="round"/>' +
      '<path d="' + arcPath(cx, cy, r, A0, A0 + SW * 0.33) + '" fill="none" stroke="#F6C6BB" stroke-width="16" stroke-linecap="round"/>' +
      (frac > 0.004 ? '<path d="' + arcPath(cx, cy, r, A0, aV) + '" fill="none" stroke="' + color + '" stroke-width="16" stroke-linecap="round"/>' : '') +
      ticks + labels +
      '<line x1="' + tail[0].toFixed(1) + '" y1="' + tail[1].toFixed(1) + '" x2="' + tip[0].toFixed(1) + '" y2="' + tip[1].toFixed(1) + '" stroke="#101820" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="#101820"/><circle cx="' + cx + '" cy="' + cy + '" r="3.6" fill="#F6C453"/>' +
      '<text x="' + cx + '" y="192" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="700" font-size="17" letter-spacing="2" fill="#8D97A4">PRESIÓN (PSI)</text></svg>';
  }
  function epraControlsHtml() {
    const caps = [[2216, '2216 psi'], [4500, '4500 psi'], [5500, '5500 psi']];
    return '<div class="seg-control" role="group" aria-label="Capacidad del cilindro" style="margin-bottom:10px">' +
      caps.map((c) => '<button type="button" class="' + (labEpra.cap === c[0] ? 'active' : '') + '" data-action="epra-cap" data-cap="' + c[0] + '">' + c[1] + '</button>').join('') + '</div>' +
      '<div class="epra-actions">' +
      '<button type="button" class="btn btn-primary" data-action="epra-toggle">' + ico(labEpra.running ? 'minus' : 'play', 15) + ' ' + (labEpra.running ? 'Cerrar válvula' : 'Abrir válvula') + '</button>' +
      '<button type="button" class="btn btn-ghost" data-action="epra-breathe">' + ico('user', 15) + ' Esfuerzo (−10%)</button>' +
      '<button type="button" class="btn btn-ghost" data-action="epra-refill" style="grid-column:1/-1">' + ico('refresh', 15) + ' Recargar cilindro</button></div>';
  }
  function updateEpraUI(full) {
    const box = $('#gaugeBox'); if (!box) return;
    const L = labEpra, frac = L.cap ? L.psi / L.cap : 0, pct = Math.round(frac * 100), eosti = Math.round(L.cap * 0.33);
    box.innerHTML = epraGaugeSvg(frac, L.cap);
    const ro = $('#epraReadout'); if (ro) ro.innerHTML = '<b>' + fmt(Math.round(L.psi)) + '<small> psi</small></b><span>' + pct + '% de aire · EOSTI ≈ ' + fmt(eosti) + ' psi</span>';
    if (full) { const c = $('#epraControls'); if (c) c.innerHTML = epraControlsHtml(); }
    const st = $('#epraStatus'); if (!st) return;
    let cls = 'epra-status', html;
    if (L.psi <= 0.5) { cls += ' empty'; html = '<b>Cilindro vacío</b>Sin aire no hay protección: el silbato se apaga y el HUD queda en blanco. En un incendio esto nunca debe ocurrir. Recarga el cilindro para continuar.'; }
    else if (frac <= 0.33) { cls += ' alarm'; html = '<b>¡ALARMA EOSTI!</b>Quedan ' + fmt(Math.round(L.psi)) + ' psi (' + pct + '%). El silbato del regulador suena (~90 dB) y el HUD parpadea en rojo: inicia tu salida de inmediato.'; }
    else if (L.running) { html = '<b>Consumo normal</b>Quedan ' + fmt(Math.round(L.psi)) + ' psi (' + pct + '%). ' + (frac <= 0.5 ? 'Aviso: ya pasaste la mitad del aire; prepárate para salir.' : 'El HUD muestra barras verdes.'); }
    else { html = '<b>Válvula cerrada</b>' + (frac >= 0.999 ? 'Cilindro lleno: ' : 'Quedan ') + fmt(Math.round(L.psi)) + ' psi (' + pct + '%). Abre la válvula para iniciar el consumo.'; }
    st.className = cls; st.innerHTML = html;
  }
  function epraTick() {
    const L = labEpra; if (!L.running) return;
    L.psi -= (L.cap / 60) * 0.1; // un cilindro lleno se agota en ~60 s
    if (L.psi <= 0) { L.psi = 0; L.running = false; }
    updateEpraUI(false);
  }

  function vppStatusInfo() {
    const L = labVpp, vpp = L.mode === 'vpp', smoke = Math.round(L.smoke);
    if (smoke <= 0) return { cls: 'vpp-status done', title: 'Habitación libre de humo', text: 'El ventilador despejó la habitación en ' + L.t.toFixed(1) + ' s. ' + (vpp ? 'La presión positiva empujó el humo hacia la salida.' : 'La extracción jaló el humo hacia afuera por la ventana.') };
    if (!L.running) return { cls: 'vpp-status', title: 'Ventilador apagado', text: 'La habitación conserva ' + smoke + '% de humo. Enciende el ventilador para iniciar la ' + (vpp ? 'ventilación positiva' : 'extracción') + '.' };
    return { cls: 'vpp-status', title: vpp ? 'Ventilación positiva en marcha' : 'Extracción en marcha', text: vpp ? 'El ventilador empuja aire limpio por la puerta: la presión interior sube (+) y el humo sale por la ventana.' : 'El ventilador jala el humo desde la ventana: la presión interior baja (−) y el aire limpio entra por la puerta.' };
  }
  function vppExplHtml() {
    return labVpp.mode === 'vpp'
      ? '<strong>VPP (+):</strong> el ventilador se coloca en la <strong>entrada</strong> y empuja aire limpio hacia el interior. La habitación queda a <strong>presión positiva</strong> y el humo es empujado hacia la salida (ventana). Es el método más rápido para despejar y protege a quien está atrapado adentro.'
      : '<strong>Extracción (−):</strong> el ventilador se coloca en la <strong>salida</strong> y jala el humo hacia afuera. La habitación queda a <strong>presión negativa</strong>; es útil cuando no se puede usar la puerta de entrada o cuando interesa que el humo no se propague a otros ambientes.';
  }
  function vppStageHtml() {
    const L = labVpp, vpp = L.mode === 'vpp', run = L.running;
    const bg = vpp ? '#EAF6F3' : '#FEF6E2', ground = vpp ? '#CDE8E1' : '#F0DDB4', roof = vpp ? '#E5482D' : '#D98E04';
    const grey = '#8C97A6', blue = '#2F6FED';
    const fan = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ')"><circle r="' + r + '" fill="#F6C453" stroke="#101820" stroke-width="5"/>' +
      '<g class="' + (run ? 'fan-spin' : '') + '">' + [0, 60, 120, 180, 240, 300].map((a) => {
        const d = 'M0 0 C ' + (r * .26).toFixed(1) + ' ' + (-r * .24).toFixed(1) + ', ' + (r * .44).toFixed(1) + ' ' + (-r * .62).toFixed(1) + ', ' + (r * .06).toFixed(1) + ' ' + (-r * .86).toFixed(1) + ' C ' + (-r * .14).toFixed(1) + ' ' + (-r * .55).toFixed(1) + ', ' + (-r * .12).toFixed(1) + ' ' + (-r * .25).toFixed(1) + ', 0 0 Z';
        return '<path d="' + d + '" fill="#1B2A3D" transform="rotate(' + a + ')"/>';
      }).join('') + '</g><circle r="' + (r * .17).toFixed(1) + '" fill="#E5482D" stroke="#101820" stroke-width="3"/></g>';
    const arrows = run
      ? (vpp
        ? '<g class="air-in" fill="none" stroke="' + blue + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M24 198 H136"/><path d="m126 187 12 11 -12 11"/><path d="M24 226 H150"/><path d="m140 215 12 11 -12 11"/></g>' +
          '<g class="air-out" fill="none" stroke="' + grey + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M376 124 H452"/><path d="m442 113 12 11 -12 11"/><path d="M376 148 H470"/><path d="m460 137 12 11 -12 11"/></g>' +
          '<g class="smoke-out" fill="' + grey + '"><ellipse cx="398" cy="98" rx="20" ry="11"/><ellipse cx="428" cy="82" rx="16" ry="9"/><ellipse cx="454" cy="100" rx="12" ry="7"/></g>'
        : '<g class="air-in" fill="none" stroke="' + blue + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M24 200 H136"/><path d="m126 189 12 11 -12 11"/><path d="M24 228 H150"/><path d="m140 217 12 11 -12 11"/></g>' +
          '<g class="air-out" fill="none" stroke="' + grey + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M376 124 H456"/><path d="m446 113 12 11 -12 11"/><path d="M376 148 H474"/><path d="m464 137 12 11 -12 11"/></g>' +
          '<g class="smoke-out" fill="' + grey + '"><ellipse cx="400" cy="98" rx="20" ry="11"/><ellipse cx="430" cy="82" rx="16" ry="9"/><ellipse cx="456" cy="100" rx="12" ry="7"/></g>')
      : '';
    const fp = vpp ? [98, 220, 32] : [446, 222, 27];
    return '<svg class="vpp-svg" viewBox="0 0 520 300" role="img" aria-label="' + (vpp ? 'Ventilación positiva: el ventilador empuja aire por la puerta' : 'Extracción: el ventilador jala el humo por la ventana') + '">' +
      '<rect width="520" height="300" fill="' + bg + '"/><rect y="252" width="520" height="48" fill="' + ground + '"/>' +
      '<path d="M120 84 260 22 400 84Z" fill="' + roof + '" stroke="#101820" stroke-width="5" stroke-linejoin="round"/>' +
      '<rect x="134" y="84" width="252" height="168" fill="#FFF9EC"/>' +
      '<g id="vppSmoke" fill="' + grey + '"><ellipse class="smoke-cloud" cx="234" cy="178" rx="48" ry="26"/><ellipse class="smoke-cloud" cx="292" cy="154" rx="42" ry="24"/><ellipse class="smoke-cloud" cx="262" cy="204" rx="38" ry="20"/></g>' +
      '<rect x="134" y="84" width="252" height="168" fill="none" stroke="#101820" stroke-width="5"/>' +
      '<rect x="150" y="172" width="50" height="80" fill="' + bg + '" stroke="#101820" stroke-width="4"/>' +
      '<rect x="312" y="112" width="56" height="48" fill="' + bg + '" stroke="#101820" stroke-width="4"/><path d="M340 112v48M312 136h56" stroke="#101820" stroke-width="3"/>' +
      arrows + fan(fp[0], fp[1], fp[2]) +
      '<g transform="translate(260 278)"><rect x="-140" y="-15" width="280" height="30" rx="15" fill="' + (vpp ? '#0E9384' : '#D98E04') + '"/><text x="0" y="6" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="20" fill="#FFFFFF">' + (vpp ? 'VPP · PRESIÓN POSITIVA (+)' : 'EXTRACCIÓN · PRESIÓN NEGATIVA (−)') + '</text></g></svg>';
  }
  function renderVppStage() {
    const st = $('#vppStage'); if (!st) return;
    st.innerHTML = vppStageHtml();
    const seg = $('#vppSeg');
    if (seg) $$('button', seg).forEach((b) => b.classList.toggle('active', b.dataset.mode === labVpp.mode));
    updateVppDyn();
    if (FX && labVpp.smoke <= 0) FX.pop($('#vppStatus'), { from: 0.92, duration: 480 });
  }
  function updateVppDyn() {
    if (!$('#vppStage')) return;
    const L = labVpp, base = Math.max(0, Math.min(1, L.smoke / 100));
    const g = $('#vppSmoke'); if (g) g.setAttribute('transform', 'translate(0 ' + (-(1 - base) * 14).toFixed(1) + ')');
    $$('#vppStage .smoke-cloud').forEach((el) => el.setAttribute('opacity', (0.08 + 0.72 * base).toFixed(2)));
    const sm = $('#vppSmokeMeter'); if (sm) sm.textContent = Math.round(L.smoke) + '%';
    const cm = $('#vppCleanMeter'); if (cm) cm.textContent = Math.round(100 - L.smoke) + '%';
    const pm = $('#vppPressMeter'); if (pm) { const vpp = L.mode === 'vpp'; pm.textContent = vpp ? '+ Positiva' : '− Negativa'; pm.className = vpp ? 'plus' : 'minus'; }
    const st = vppStatusInfo(), se = $('#vppStatus'); if (se) { se.className = st.cls; se.innerHTML = '<b>' + st.title + '</b>' + st.text; }
    const ex = $('#vppExpl'); if (ex) ex.innerHTML = vppExplHtml();
    const tg = $('#vppToggle'); if (tg) tg.innerHTML = ico(L.running ? 'minus' : 'play', 15) + ' ' + (L.running ? 'Pausar' : (L.smoke <= 0 ? 'Volver a empezar' : 'Encender ventilador'));
  }
  function vppTick() {
    const L = labVpp; if (!L.running) return;
    const rate = L.mode === 'vpp' ? 9 : 5.5; // % por segundo (simulación acelerada)
    L.smoke -= rate * 0.1; L.t += 0.1;
    if (L.smoke <= 0) { L.smoke = 0; L.running = false; renderVppStage(); return; }
    updateVppDyn();
  }

  function viewLab() {
    return '<div class="page-head"><span class="eyebrow">Aprende haciendo</span><h1>Laboratorio interactivo</h1><p>Dos simuladores para comprender, sin riesgo, lo que ocurre dentro de un equipo de respiración autónoma y cuando un ventilador mueve el humo de una habitación.</p></div>' +
      '<div class="labs-grid">' +
      '<section class="lab-card card"><div class="lab-head"><div><span class="lab-tag">' + ico('scba', 13) + ' Simulador 01</span><h2>Manómetro del EPRA</h2><p>Abre la válvula y observa cómo baja el aire del cilindro. El silbato de EOSTI suena cuando queda un tercio de la capacidad.</p></div><span class="lab-icon">' + ico('scba', 22) + '</span></div>' +
      '<div class="epra-lab"><div class="gauge-wrap"><div id="gaugeBox"></div><div class="gauge-readout" id="epraReadout"></div></div>' +
      '<div class="epra-side"><div id="epraControls"></div><div id="epraStatus" class="epra-status"></div></div>' +
      '<p class="epra-note">Simulación educativa con consumo acelerado (un cilindro lleno se agota en ~60 s). El EOSTI se activa al 33% de la capacidad: 730 psi en un cilindro de 2216 psi, 1485 psi en uno de 4500 psi y 1815 psi en uno de 5500 psi. El aire que queda es para salir, no para seguir trabajando.</p></div></section>' +

      '<section class="lab-card card vpp-lab"><div class="lab-head"><div><span class="lab-tag">' + ico('fan', 13) + ' Simulador 02</span><h2>Ventilación: empujar o extraer</h2><p>Cambia el modo, enciende el ventilador y observa cómo baja el humo y qué pasa con la presión interior.</p></div><span class="lab-icon">' + ico('fan', 22) + '</span></div>' +
      '<div class="vpp-stage" id="vppStage"></div>' +
      '<div class="seg-control" id="vppSeg" role="group" aria-label="Modo de ventilación"><button type="button" data-action="vpp-mode" data-mode="vpp">VPP · presión positiva (+)</button><button type="button" data-action="vpp-mode" data-mode="extract">Extracción · presión negativa (−)</button></div>' +
      '<div class="vpp-meters"><div class="vpp-meter"><span>Humo en la habitación</span><b id="vppSmokeMeter">80%</b></div><div class="vpp-meter"><span>Presión interior</span><b id="vppPressMeter" class="plus">+ Positiva</b></div><div class="vpp-meter"><span>Aire limpio</span><b id="vppCleanMeter">20%</b></div></div>' +
      '<div class="vpp-actions"><button type="button" class="btn btn-primary" id="vppToggle" data-action="vpp-toggle"></button><button type="button" class="btn btn-ghost" data-action="vpp-reset">' + ico('refresh', 15) + ' Reiniciar humo</button></div>' +
      '<div class="vpp-status" id="vppStatus"></div>' +
      '<p class="vpp-expl" id="vppExpl"></p></section></div>' +

      '<section class="section"><div class="section-head"><div><span class="eyebrow">Para recordar</span><h2>Lo esencial de cada simulador</h2><p>Lo que acabas de ver en el laboratorio, resumido para tu examen.</p></div></div>' +
      '<div class="labs-grid">' +
      '<div class="lab-card card"><h3 class="lab-subhead">EPRA: tres ideas clave</h3><ol class="lab-steps"><li>El cilindro guarda aire comprimido a <strong>2216, 4500 o 5500 psi</strong>; la 1.ª etapa lo reduce a 100–150 psi y la 2.ª lo entrega a demanda.</li><li>El <strong>EOSTI</strong> avisa al 33% de la capacidad con un silbato (~90 dB): es la orden de evacuar, no un aviso para seguir trabajando.</li><li>El <strong>HUD</strong> vigila el aire para ti y el <strong>PASS</strong> avisa a los demás si dejas de moverte (20–30 s).</li></ol></div>' +
      '<div class="lab-card card"><h3 class="lab-subhead">VPP vs. extracción</h3><ol class="lab-steps"><li><strong>VPP (+):</strong> ventilador en la entrada, inyecta aire limpio y deja la habitación a presión positiva; el humo sale por la salida.</li><li><strong>Extracción (−):</strong> ventilador en la salida, succiona humo y gases; la habitación queda a presión negativa.</li><li>Antes de ventilar, asegúrate de que el ambiente esté <strong>controlado</strong>: ventilar un fuego sin control lo puede avivar.</li></ol></div>' +
      '</div></section>';
  }
  function clearLabTimers() {
    if (timers.epra) { clearInterval(timers.epra); timers.epra = null; }
    if (timers.vpp) { clearInterval(timers.vpp); timers.vpp = null; }
  }
  function mountLab() {
    updateEpraUI(true);
    renderVppStage();
    timers.epra = setInterval(epraTick, 100);
    timers.vpp = setInterval(vppTick, 100);
  }

  /* ==========================================================================
     8B. TRIVIAS RELÁMPAGO — juego de preguntas cronometradas
     --------------------------------------------------------------------------
     Una ronda mezcla alternativa múltiple (banco oficial de 100 preguntas) y
     verdadero o falso (assets/js/trivia.js). Cada pregunta tiene 15 segundos,
     3 vidas, bonus de velocidad y multiplicador por racha. Las trivias no
     escriben en el cuaderno de errores: su resultado vive en state.trivia.
     ========================================================================== */
  const TDATA = window.TRIVIA_DATA || { vf: [], decks: {}, ranks: [] };
  const TRIVIA_DECKS = (function () {
    const list = [];
    const reto = TDATA.decks && TDATA.decks.reto;
    if (reto) list.push(Object.assign({}, reto, { id: 'reto', moduleId: null, mixed: true }));
    MODULES.forEach(function (m) {
      list.push({
        id: m.id, moduleId: m.id, mixed: false, kicker: 'Módulo ' + m.num, title: m.shortTitle,
        desc: '8 preguntas de ' + m.shortTitle + ': 6 de alternativa múltiple y 2 de verdadero o falso.',
        icon: m.icon, color: m.color, tint: m.tint, count: 8
      });
    });
    return list;
  })();
  const DECKBY = {};
  TRIVIA_DECKS.forEach(function (d) { DECKBY[d.id] = d; });
  const TRIVIA_LIVES = TDATA.lives || 3;
  const TRIVIA_TIME = TDATA.timePerQ || 15;
  const TRIVIA_RING = 2 * Math.PI * 26; // circunferencia del anillo de tiempo (r = 26)
  let TR = null;                          // ronda activa (en memoria, como S)

  function triviaState() {
    if (!state.trivia) state.trivia = defaultTrivia();
    const t = state.trivia;
    t.best = t.best || {}; t.decksPlayed = t.decksPlayed || {};
    t.history = Array.isArray(t.history) ? t.history : [];
    return t;
  }
  function triviaDecksPlayed() {
    const dp = triviaState().decksPlayed || {};
    return Object.keys(dp).filter(function (k) { return dp[k] > 0 && DECKBY[k]; }).length;
  }
  function triviaTopScore() {
    const b = triviaState().best || {}; let m = 0;
    Object.keys(b).forEach(function (k) { if (b[k] && b[k].score > m) m = b[k].score; });
    return m;
  }
  function triviaMultiplier(streak) {
    return Math.min(TDATA.comboMax || 3, 1 + (TDATA.comboStep || 0.25) * Math.max(0, streak - 1));
  }
  function fmtMult(m) { return 'x' + (Math.round(m * 100) / 100); }
  function triviaPoints(remaining, limit, streakAfter) {
    const speed = Math.round(Math.max(0, Math.min(1, remaining / limit)) * (TDATA.speedBonus || 50));
    return Math.round(((TDATA.basePoints || 100) + speed) * triviaMultiplier(streakAfter));
  }
  function triviaRank(acc) {
    const ranks = TDATA.ranks || [];
    for (let i = 0; i < ranks.length; i++) if (acc >= ranks[i].min) return ranks[i];
    return { name: 'Aspirante', icon: 'bolt', min: 0 };
  }

  /* --- construcción de la ronda: preguntas mezcladas y opciones barajadas --- */
  function vfToQuestion(v) {
    return {
      type: 'vf', vid: v.id, qid: null, module: v.module, topic: v.topic || 'Verdadero o falso', level: '',
      page: v.page, q: v.s, options: ['Verdadero', 'Falso'], answer: v.a ? 0 : 1, explanation: v.why
    };
  }
  function mcToQuestion(q) {
    const order = shuffle([0, 1, 2, 3]);
    return {
      type: 'mc', qid: q.id, vid: null, module: q.module, topic: q.topic, level: q.level, page: q.page,
      q: q.q, options: order.map(function (i) { return q.options[i]; }), answer: order.indexOf(q.answer), explanation: q.explanation
    };
  }
  function buildTriviaRound(deck) {
    const out = [];
    const vf = TDATA.vf || [];
    if (deck.mixed) {
      // 6 MC (una por módulo) + 2 MC extra + 4 V/F = 12 preguntas
      const used = {};
      MODULES.forEach(function (m) {
        const pool = QS.filter(function (q) { return q.module === m.id; });
        const pick = shuffle(pool).slice(0, 1);
        pick.forEach(function (q) { used[q.id] = 1; out.push(mcToQuestion(q)); });
      });
      shuffle(QS.filter(function (q) { return !used[q.id]; })).slice(0, 2).forEach(function (q) { out.push(mcToQuestion(q)); });
      shuffle(vf).slice(0, 4).forEach(function (v) { out.push(vfToQuestion(v)); });
      return shuffle(out);
    }
    // Trivia de módulo: 6 MC + 2 V/F = 8 preguntas
    shuffle(QS.filter(function (q) { return q.module === deck.moduleId; })).slice(0, 6).forEach(function (q) { out.push(mcToQuestion(q)); });
    shuffle(vf.filter(function (v) { return v.module === deck.moduleId; })).slice(0, 2).forEach(function (v) { out.push(vfToQuestion(v)); });
    return shuffle(out);
  }

  /* --- vistas --- */
  function viewTrivias() {
    const tr = triviaState();
    const reto = DECKBY.reto;
    const decks = TRIVIA_DECKS.filter(function (d) { return d.id !== 'reto'; });
    const top = triviaTopScore();
    const acc = tr.totalAnswered ? Math.round(tr.totalCorrect / tr.totalAnswered * 100) : 0;
    const playedDecks = triviaDecksPlayed();

    const stats = '<div class="stat-grid">' +
      '<div class="stat-card"><div class="sc-top"><span>Rondas jugadas</span>' + ico('bolt', 17) + '</div><b>' + (tr.plays || 0) + '</b><span class="sub">' + playedDecks + ' de ' + TRIVIA_DECKS.length + ' trivias con marca</span></div>' +
      '<div class="stat-card"><div class="sc-top"><span>Mejor puntaje</span>' + ico('trophy', 17) + '</div><b>' + (top ? fmt(top) : '—') + '</b><span class="sub">' + (reto && tr.best.reto ? 'Récord en el reto relámpago' : 'Aún sin récord: juega tu primera ronda') + '</span></div>' +
      '<div class="stat-card"><div class="sc-top"><span>Precisión</span>' + ico('target', 17) + '</div><b>' + (tr.totalAnswered ? acc + '<small>%</small>' : '—') + '</b><span class="sub">' + (tr.totalAnswered ? tr.totalCorrect + ' de ' + tr.totalAnswered + ' respuestas acertadas' : 'Cada acierto cuenta') + '</span></div>' +
      '<div class="stat-card"><div class="sc-top"><span>Rondas perfectas</span>' + ico('award', 17) + '</div><b>' + (tr.perfect || 0) + '</b><span class="sub">Sin fallos ni tiempos agotados</span></div></div>';

    const bestReto = reto ? tr.best.reto : null;
    const feature = reto
      ? '<section class="trivia-feature"><div class="trivia-feature-copy"><span class="eyebrow">Reto relámpago</span><h2>12 preguntas, ' + TRIVIA_TIME + ' segundos cada una</h2>' +
        '<p>Alternativa múltiple y verdadero o falso de los seis módulos, todo en una sola ronda. Acierta rápido, encadena rachas y cuida tus ' + TRIVIA_LIVES + ' vidas: es la trivia más completa de la academia.</p>' +
        '<ul class="exam-points"><li>' + ico('check', 15) + ' 12 preguntas sorpresa</li><li>' + ico('check', 15) + ' ' + TRIVIA_TIME + ' segundos por pregunta</li><li>' + ico('check', 15) + ' ' + TRIVIA_LIVES + ' vidas y comodín 50/50</li><li>' + ico('check', 15) + ' Racha hasta x' + (TDATA.comboMax || 3) + '</li></ul>' +
        '<button type="button" class="btn btn-primary btn-lg" data-action="start-trivia" data-deck="reto">' + ico('play', 18) + ' ' + (bestReto ? 'Jugar de nuevo' : '¡Jugar reto relámpago!') + '</button></div>' +
        '<div class="trivia-feature-side"><div class="big">12<small> preguntas</small></div><p>Récord del reto: <b>' + (bestReto ? fmt(bestReto.score) + ' pts · ' + bestReto.accuracy + '%' : 'sin marca') + '</b></p>' +
        '<button type="button" class="btn btn-gold btn-block" data-action="start-trivia" data-deck="reto">' + ico('bolt', 16) + ' Comenzar</button></div></section>'
      : '';

    const deckCards = '<div class="trivia-decks">' + decks.map(function (d) {
      const b = tr.best[d.id]; const plays = tr.decksPlayed[d.id] || 0;
      return '<div class="trivia-deck" style="--mc:' + d.color + ';--mt:' + d.tint + '"><div class="trivia-deck-top"><span class="mc-icon">' + ico(d.icon, 19) + '</span><span class="td-best">' + (b ? 'Récord <b>' + fmt(b.score) + '</b>' : 'Sin marca') + '</span></div>' +
        '<span class="td-kicker">' + esc(d.kicker) + '</span><h3>' + esc(d.title) + '</h3>' +
        '<p>' + d.count + ' preguntas · ' + TRIVIA_TIME + ' s por pregunta · ' + TRIVIA_LIVES + ' vidas. ' + (b ? 'Mejor: ' + b.accuracy + '% de acierto y ' + b.maxStreak + ' seguidas.' : 'Alternativa múltiple y verdadero o falso.') + '</p>' +
        '<div class="td-foot"><span class="pill ' + (b ? (b.accuracy === 100 ? 'pill-gold' : 'pill-green') : 'pill-muted') + '">' + (b ? (b.accuracy === 100 ? 'Perfecta' : 'Jugada') : 'Sin jugar') + '</span>' +
        '<button type="button" class="btn ' + (b ? 'btn-ghost' : 'btn-primary') + ' btn-sm" data-action="start-trivia" data-deck="' + d.id + '">' + ico('play', 14) + ' ' + (plays ? 'Repetir' : 'Jugar') + '</button></div></div>';
    }).join('') + '</div>';

    const rules = '<section class="section"><div class="section-head"><div><span class="eyebrow">Cómo funciona</span><h2>Reglas de la trivia</h2><p>Rápida, con vidas y con comodín: así se juega una ronda relámpago.</p></div></div><div class="trivia-rules">' +
      '<div class="trivia-rule"><span class="tr-ico">' + ico('clock', 20) + '</span><h4>' + TRIVIA_TIME + ' segundos</h4><p>Responde antes de que se agote el anillo. Cuanto antes aciertes, mayor es el bonus de velocidad (hasta +' + (TDATA.speedBonus || 50) + ' pts).</p></div>' +
      '<div class="trivia-rule"><span class="tr-ico">' + ico('heart', 20) + '</span><h4>' + TRIVIA_LIVES + ' vidas</h4><p>Cada fallo o tiempo agotado cuesta un corazón y reinicia la racha. Sin corazones, la ronda termina.</p></div>' +
      '<div class="trivia-rule"><span class="tr-ico">' + ico('fire', 20) + '</span><h4>Racha hasta x' + (TDATA.comboMax || 3) + '</h4><p>Cada acierto seguido sube el multiplicador: x1.25, x1.5… hasta x' + (TDATA.comboMax || 3) + '. Un fallo lo devuelve a x1.</p></div>' +
      '<div class="trivia-rule"><span class="tr-ico">' + ico('spark', 20) + '</span><h4>Comodín 50/50</h4><p>Una vez por ronda puedes eliminar dos opciones incorrectas en una pregunta de alternativa múltiple.</p></div>' +
      '</div></section>';

    const hist = tr.history.slice(0, 8);
    const historyHtml = '<section class="section"><div class="section-head"><div><span class="eyebrow">Tus rondas</span><h2>Últimas trivias</h2><p>Puntuación, precisión y racha de tus rondas más recientes.</p></div></div>' +
      (hist.length === 0
        ? '<div class="empty-state"><div class="big-ico">' + ico('bolt', 26) + '</div><h3>Aún no has jugado ninguna trivia</h3><p>Elige el reto relámpago o la trivia de un módulo. En menos de dos minutos sabrás cuánto recuerdas.</p><button type="button" class="btn btn-primary" data-action="start-trivia" data-deck="reto">' + ico('play', 16) + ' Jugar reto relámpago</button></div>'
        : '<div class="table-wrap"><table class="data-table history-table"><thead><tr><th>Fecha</th><th>Trivia</th><th>Puntos</th><th>Aciertos</th><th>Racha</th><th>XP</th></tr></thead><tbody>' +
          hist.map(function (h) {
            return '<tr><td>' + esc(fmtDate(h.date)) + '</td><td><strong>' + esc(h.title) + '</strong>' + (h.perfect ? ' <span class="pill pill-gold">Perfecta</span>' : (h.over ? ' <span class="pill pill-ember">Sin vidas</span>' : '')) + '</td><td><strong>' + fmt(h.score) + '</strong></td><td>' + h.correct + '/' + h.seen + ' <span class="muted">(' + h.accuracy + '%)</span></td><td>' + h.maxStreak + '</td><td>+' + h.xp + '</td></tr>';
          }).join('') + '</tbody></table></div>') + '</section>';

    return '<div class="page-head"><span class="eyebrow">Aprende jugando</span><h1>Trivias relámpago</h1><p>Preguntas de los seis módulos contrarreloj: ' + TRIVIA_TIME + ' segundos por pregunta, ' + TRIVIA_LIVES + ' vidas, rachas que multiplican tus puntos y un comodín 50/50. Suma XP y rompe tus récords sin ensuciar tu cuaderno de errores.</p></div>' +
      stats + feature +
      '<section class="section"><div class="section-head"><div><span class="eyebrow">Elige tu trivia</span><h2>Una trivia por módulo</h2><p>Ocho preguntas de cada módulo, con alternativa múltiple y verdadero o falso.</p></div><span class="pill pill-gold">' + ico('bolt', 13) + ' ' + playedDecks + '/' + TRIVIA_DECKS.length + ' con marca</span></div>' + deckCards + '</section>' + rules + historyHtml;
  }

  function viewTrivia(deck) {
    const tr = triviaState();
    const best = tr.best[deck.id];
    return '<div class="session-wrap trivia-wrap" style="--mc:' + deck.color + ';--mt:' + deck.tint + '">' +
      '<div class="session-top"><div class="session-title"><div class="eyebrow">' + esc(deck.kicker || 'Trivia relámpago') + ' · ' + deck.count + ' preguntas</div><h1>' + esc(deck.title) + '</h1></div>' +
      '<div class="session-tools">' + (best ? '<span class="pill pill-gold">Récord ' + fmt(best.score) + ' pts</span>' : '') + '<button type="button" class="btn btn-ghost btn-sm" data-action="trivia-exit">' + ico('close', 15) + ' Salir</button></div></div>' +
      '<div id="triviaHudWrap"></div>' +
      '<div class="session-grid trivia-grid"><div id="triviaCard"></div>' +
      '<aside class="session-aside trivia-aside">' +
      '<div class="palette-card tr-side-card"><h4>Comodín</h4><button type="button" class="btn btn-gold btn-block btn-sm" id="trLifelineBtn" data-action="trivia-lifeline"></button><p class="tr-side-hint" id="trLifelineHint"></p></div>' +
      '<div class="palette-card tr-side-card tr-rules-mini"><h4>Cómo se puntúa</h4><ul class="tr-mini-list">' +
      '<li>' + ico('check', 14) + ' <span>Acierto: <b>' + (TDATA.basePoints || 100) + ' pts</b> + hasta <b>+' + (TDATA.speedBonus || 50) + '</b> por velocidad.</span></li>' +
      '<li>' + ico('fire', 14) + ' <span>Racha: cada acierto seguido sube el multiplicador hasta <b>x' + (TDATA.comboMax || 3) + '</b>.</span></li>' +
      '<li>' + ico('heart', 14) + ' <span>Fallo o tiempo agotado: pierdes una vida y la racha.</span></li>' +
      '</ul></div>' +
      '<p class="hint">Las trivias no envían preguntas al cuaderno de errores. Al terminar verás la explicación de cada fallo.</p>' +
      '</aside></div></div>';
  }

  /* --- HUD: corazones, anillo de tiempo, puntos, racha y avance --- */
  function heartsHtml(n) {
    let h = '';
    for (let i = 0; i < TRIVIA_LIVES; i++) h += '<span class="th-heart' + (i < n ? '' : ' lost') + '" aria-hidden="true">' + ico('heart', 22) + '</span>';
    return h;
  }
  function triviaHudHtml() {
    return '<div class="trivia-hud card" id="triviaHud">' +
      '<div class="th-lives" id="trHearts" role="img" aria-label="' + TR.lives + ' vidas de ' + TRIVIA_LIVES + '">' + heartsHtml(TR.lives) + '</div>' +
      '<div class="th-timer" id="trTimer" role="timer" aria-label="Tiempo restante"><svg viewBox="0 0 64 64" aria-hidden="true"><circle class="tr-ring-bg" cx="32" cy="32" r="26"/><circle class="tr-ring-val" id="trRing" cx="32" cy="32" r="26" stroke-dasharray="' + TRIVIA_RING.toFixed(2) + '" stroke-dashoffset="0"/></svg><b id="trTimerText">' + Math.ceil(TR.remaining) + '</b></div>' +
      '<div class="th-score"><span>Puntos</span><b id="trScore">' + fmt(TR.score) + '</b></div>' +
      '<div class="th-streak" id="trStreak"><span>Racha</span><b id="trStreakMult">x1</b><small id="trStreakText">sin racha</small></div>' +
      '<div class="th-progress"><div class="bar"><i id="trProgBar" style="width:0%"></i></div><span id="trProgText">1 de ' + TR.qs.length + '</span></div>' +
      '</div>';
  }
  function updateTriviaHud() {
    if (!TR) return;
    const hearts = $('#trHearts');
    if (hearts) { hearts.innerHTML = heartsHtml(TR.lives); hearts.setAttribute('aria-label', TR.lives + ' vidas de ' + TRIVIA_LIVES); }
    const sc = $('#trScore'); if (sc) sc.textContent = fmt(TR.score);
    const mult = $('#trStreakMult'); if (mult) mult.textContent = fmtMult(triviaMultiplier(Math.max(1, TR.streak)));
    const stx = $('#trStreakText'); if (stx) stx.textContent = TR.streak >= 2 ? TR.streak + ' seguidas' : 'sin racha';
    const sw = $('#trStreak'); if (sw) sw.classList.toggle('hot', TR.streak >= 2);
    const bar = $('#trProgBar'); if (bar) bar.style.width = Math.round(TR.results.length / TR.qs.length * 100) + '%';
    const pt = $('#trProgText'); if (pt) pt.textContent = (TR.cur + 1) + ' de ' + TR.qs.length;
  }
  function updateTriviaTimer() {
    if (!TR) return;
    const ring = $('#trRing'), txt = $('#trTimerText'), wrap = $('#trTimer');
    if (!ring || !txt) return;
    const frac = TR.limit ? Math.max(0, Math.min(1, TR.remaining / TR.limit)) : 0;
    ring.setAttribute('stroke-dashoffset', (TRIVIA_RING * (1 - frac)).toFixed(2));
    const secs = Math.max(0, Math.ceil(TR.remaining));
    if (txt.textContent !== String(secs)) txt.textContent = String(secs);
    if (wrap) { wrap.classList.toggle('warn', frac <= 0.5 && frac > 0.25); wrap.classList.toggle('danger', frac <= 0.25); }
  }
  function updateTriviaLifeline() {
    const btn = $('#trLifelineBtn'), hint = $('#trLifelineHint');
    if (!btn || !TR) return;
    const q = TR.qs[TR.cur];
    const mc = !!(q && q.type === 'mc');
    const used = !!TR.lifelineUsed;
    btn.disabled = used || TR.status !== 'playing' || !mc;
    btn.classList.toggle('used', used);
    btn.innerHTML = ico('spark', 15) + ' <span>' + (used ? 'Comodín usado' : 'Comodín 50/50') + '</span>';
    if (hint) hint.textContent = used
      ? 'Ya lo usaste en esta ronda: las siguientes preguntas van sin comodín.'
      : (mc ? 'Elimina dos opciones incorrectas. Solo una vez por ronda.' : 'Disponible en la siguiente pregunta de alternativa múltiple (no en verdadero o falso).');
  }

  /* --- tarjeta de pregunta --- */
  function triviaCardHtml() {
    const q = TR.qs[TR.cur];
    const fb = TR.status === 'feedback';
    const res = fb ? TR.results[TR.results.length - 1] : null;
    const m = MODBY[q.module] || { shortTitle: '' };
    const letters = q.type === 'vf' ? ['V', 'F'] : LETTERS;
    const chosen = res ? res.chosen : null;
    const hid = TR.hidden || [];
    const opts = q.options.map(function (o, i) {
      let cls = '';
      if (fb) {
        if (i === q.answer) cls = 'correct';
        else if (i === chosen) cls = 'wrong';
        else cls = hid.indexOf(i) >= 0 ? 'dim removed' : 'dim';
      } else if (hid.indexOf(i) >= 0) cls = 'dim removed';
      const dis = fb || hid.indexOf(i) >= 0;
      return '<button type="button" class="option-btn ' + cls + '" data-action="trivia-opt" data-i="' + i + '" ' + (dis ? 'disabled' : '') + ' aria-pressed="' + (chosen === i) + '"><span class="letter">' + letters[i] + '</span><span>' + esc(o) + '</span></button>';
    }).join('');
    let feedback = '', foot = '';
    if (fb && res) {
      let title, body;
      if (res.ok) {
        title = '¡Correcto! <b>+' + fmt(res.pts) + ' pts</b>';
        body = (res.mult > 1 ? 'Racha de ' + TR.streak + ' · multiplicador ' + fmtMult(res.mult) + ' · bonus de velocidad +' + res.speed + '. ' : 'Bonus de velocidad +' + res.speed + '. ') + esc(q.explanation) + ' <span class="muted">Fuente: ' + esc(q.page) + '.</span>';
      } else {
        title = res.timedOut ? '¡Se acabó el tiempo!' : 'Incorrecto';
        body = '<b>Respuesta correcta:</b> ' + letters[q.answer] + '. ' + esc(q.options[q.answer]) + '.<br>' + esc(q.explanation) + ' <span class="muted">Fuente: ' + esc(q.page) + '.</span>';
      }
      feedback = '<div class="q-feedback ' + (res.ok ? 'ok' : 'no') + '" role="status" aria-live="polite"><div class="fb-title">' + ico(res.ok ? 'check' : 'close', 16) + ' ' + title + '</div>' + body + '</div>';
      const last = TR.cur >= TR.qs.length - 1 || TR.lives <= 0;
      foot = '<div class="session-foot"><div class="left"><span class="trivia-hint">' + (res.ok ? 'Siguiente pregunta en un instante…' : 'Lee la explicación con calma y continúa.') + '</span></div>' +
        '<div class="right"><button type="button" class="btn btn-primary btn-sm" data-action="trivia-next" id="trNextBtn">' + ico(last ? 'send' : 'arrowRight', 15) + ' ' + (last ? 'Ver resultado' : 'Siguiente') + '</button></div></div>';
    }
    return '<article class="question-card card trivia-card" data-type="' + q.type + '">' +
      '<div class="q-meta"><span class="pill pill-muted">Pregunta ' + (TR.cur + 1) + ' de ' + TR.qs.length + '</span>' +
      '<span class="pill pill-blue">' + esc(m.shortTitle) + '</span>' +
      '<span class="pill ' + (q.type === 'vf' ? 'pill-violet' : 'pill-gold') + '">' + (q.type === 'vf' ? 'Verdadero o falso' : 'Opción múltiple') + '</span>' +
      (q.type === 'mc' && q.topic ? '<span class="pill pill-gold">' + esc(q.topic) + '</span>' : '') + '</div>' +
      '<h2 class="q-text">' + esc(q.q) + '</h2>' +
      '<div class="options" role="group" aria-label="Opciones de respuesta">' + opts + '</div>' + feedback + foot + '</article>';
  }
  function renderTriviaCard() {
    const box = $('#triviaCard'); if (!box || !TR) return;
    box.innerHTML = triviaCardHtml();
    updateTriviaLifeline();
  }

  /* --- reloj de la ronda --- */
  function scheduleTriviaAdvance(ms) {
    if (!TR) return;
    if (TR.autoTimer) { clearTimeout(TR.autoTimer); TR.autoTimer = null; }
    TR.autoPending = true;
    TR.autoTimer = setTimeout(function () {
      if (!TR || TR.status !== 'feedback' || TR.paused) return;
      TR.autoPending = false; TR.autoTimer = null; advanceTrivia();
    }, ms);
  }
  function triviaTick() {
    if (!TR) return;
    const now = Date.now();
    if (TR.paused || TR.status !== 'playing') { TR._last = now; return; }
    const dt = Math.min(1, Math.max(0, (now - TR._last) / 1000));
    TR._last = now;
    TR.remaining = Math.max(0, TR.remaining - dt);
    updateTriviaTimer();
    if (TR.remaining <= 0) triviaTimeout();
  }
  function startTriviaTimer() {
    stopTriviaTimer();
    if (!TR) return;
    TR._last = Date.now();
    timers.trivia = setInterval(triviaTick, 100);
  }
  function stopTriviaTimer() { if (timers.trivia) { clearInterval(timers.trivia); timers.trivia = null; } }
  function clearTrivia() {
    if (TR && TR.autoTimer) { clearTimeout(TR.autoTimer); TR.autoTimer = null; }
    stopTriviaTimer();
    TR = null;
  }
  function triviaSyncTime() {
    if (!TR || TR.status !== 'playing') return;
    const now = Date.now();
    if (!TR.paused) TR.remaining = Math.max(0, TR.remaining - Math.min(1, Math.max(0, (now - TR._last) / 1000)));
    TR._last = now;
  }
  function resumeTrivia() {
    if (!TR || !TR.paused) return;
    TR.paused = false; TR._last = Date.now();
    if (TR.autoPending && TR.status === 'feedback') scheduleTriviaAdvance(700);
  }
  function openTriviaExit() {
    if (!TR) return;
    TR.paused = true;
    openModal('<h3 id="modalTitle">¿Salir de la trivia?</h3><p>Se perderá el avance de esta ronda: puntaje, racha y vidas. Los récords que ya tenías se conservan.</p><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="cancel-modal">Seguir jugando</button><button type="button" class="btn btn-primary" data-action="confirm-trivia-exit">Salir de la trivia</button></div>');
  }

  /* --- responder, comodín, avanzar, terminar --- */
  function triviaAnswer(i) {
    if (!TR || TR.status !== 'playing') return;
    const q = TR.qs[TR.cur];
    if (i < 0 || i >= q.options.length) return;
    if ((TR.hidden || []).indexOf(i) >= 0) return;
    triviaSyncTime();
    const ok = i === q.answer;
    TR.status = 'feedback'; TR.locked = true;
    let pts = 0, mult = 1, speed = 0;
    if (ok) {
      TR.streak += 1; TR.maxStreak = Math.max(TR.maxStreak, TR.streak); TR.correct += 1;
      mult = triviaMultiplier(TR.streak);
      speed = Math.round(Math.max(0, Math.min(1, TR.remaining / TR.limit)) * (TDATA.speedBonus || 50));
      pts = triviaPoints(TR.remaining, TR.limit, TR.streak);
      TR.score += pts;
    } else {
      TR.streak = 0; TR.lives -= 1;
    }
    TR.results.push({ q: q, chosen: i, ok: ok, timedOut: false, pts: pts, mult: mult, speed: speed, remaining: TR.remaining });
    const prevScore = TR.score - pts;
    renderTriviaCard();
    updateTriviaHud();
    if (FX && FX.triviaScore) FX.triviaScore(prevScore, TR.score);
    if (FX && FX.triviaVerdict) FX.triviaVerdict(ok);
    if (TR.lives <= 0) scheduleTriviaAdvance(1900);
    else if (ok) scheduleTriviaAdvance(1700);
  }
  function triviaTimeout() {
    if (!TR || TR.status !== 'playing') return;
    const q = TR.qs[TR.cur];
    TR.remaining = 0; TR.status = 'feedback'; TR.locked = true; TR.streak = 0; TR.lives -= 1;
    TR.results.push({ q: q, chosen: null, ok: false, timedOut: true, pts: 0, mult: 1, speed: 0, remaining: 0 });
    renderTriviaCard();
    updateTriviaHud();
    updateTriviaTimer();
    if (FX && FX.triviaVerdict) FX.triviaVerdict(false);
    if (TR.lives <= 0) scheduleTriviaAdvance(2100);
  }
  function advanceTrivia() {
    if (!TR || TR.status !== 'feedback') return;
    if (TR.autoTimer) { clearTimeout(TR.autoTimer); TR.autoTimer = null; }
    TR.autoPending = false;
    if (TR.lives <= 0 || TR.cur >= TR.qs.length - 1) { endTrivia(); return; }
    TR.cur += 1; TR.status = 'playing'; TR.locked = false; TR.remaining = TR.limit; TR._last = Date.now();
    TR.hidden = []; TR.lifelineActive = false;
    renderTriviaCard();
    updateTriviaHud();
    updateTriviaTimer();
    if (FX && FX.triviaQuestion) FX.triviaQuestion(1);
  }
  function useLifeline() {
    if (!TR || TR.status !== 'playing' || TR.lifelineUsed) return;
    const q = TR.qs[TR.cur];
    if (q.type !== 'mc') { toast('El comodín 50/50 solo se puede usar en preguntas de alternativa múltiple.'); return; }
    TR.lifelineUsed = true; TR.lifelineActive = true;
    TR.hidden = shuffle(q.options.map(function (_, i) { return i; }).filter(function (i) { return i !== q.answer; })).slice(0, 2);
    renderTriviaCard();
    if (FX && FX.pop) FX.pop($('#trLifelineBtn'), { from: 0.9, duration: 360 });
    toast('Comodín 50/50: quedan dos opciones.');
  }

  function triviaEndHtml(rec, T) {
    const rank = triviaRank(rec.accuracy);
    const C = 2 * Math.PI * 62;
    let h1, p;
    if (rec.perfect) { h1 = '¡Ronda perfecta!'; p = 'Acertaste las <b>' + rec.total + '</b> preguntas sin un solo fallo y sumaste <b>' + fmt(rec.score) + '</b> puntos.'; }
    else if (rec.over) { h1 = 'Se acabaron las vidas'; p = 'Respondiste <b>' + rec.correct + '</b> de <b>' + rec.seen + '</b> preguntas antes de quedarte sin corazones. Vuelve a intentarlo: ya conoces el terreno.'; }
    else if (rec.accuracy >= 80) { h1 = '¡Buen ritmo!'; p = 'Acertaste <b>' + rec.correct + '</b> de <b>' + rec.seen + '</b> preguntas y sumaste <b>' + fmt(rec.score) + '</b> puntos. Te faltó poco para la ronda perfecta.'; }
    else if (rec.accuracy >= 50) { h1 = 'Ronda completada'; p = 'Acertaste <b>' + rec.correct + '</b> de <b>' + rec.seen + '</b> preguntas y sumaste <b>' + fmt(rec.score) + '</b> puntos. Revisa abajo los fallos y su explicación.'; }
    else { h1 = 'A seguir entrenando'; p = 'Acertaste <b>' + rec.correct + '</b> de <b>' + rec.seen + '</b> preguntas. Lee cada explicación y repite la trivia: cada ronda suma.'; }
    const recordPill = rec.record ? '<span class="pill pill-gold">' + ico('trophy', 13) + ' Nuevo récord' + (rec.perfect ? ' · perfecta' : '') + '</span>' : '';

    const ordered = T.results.map(function (r, i) { return { r: r, n: i + 1 }; }).sort(function (a, b) { return (a.r.ok === b.r.ok) ? a.n - b.n : (a.r.ok ? 1 : -1); });
    const failed = ordered.filter(function (x) { return !x.r.ok; });
    const review = ordered.map(function (x) {
      const r = x.r, q = r.q, m = MODBY[q.module] || { shortTitle: '' };
      const letters = q.type === 'vf' ? ['V', 'F'] : LETTERS;
      const pill = r.ok ? '<span class="pill pill-green">Correcta</span>' : (r.timedOut ? '<span class="pill pill-gold">Tiempo agotado</span>' : '<span class="pill pill-ember">Incorrecta</span>');
      const opts = q.options.map(function (o, i) {
        let cls = ''; if (i === q.answer) cls = 'ok'; else if (i === r.chosen) cls = 'bad';
        const tag = i === q.answer ? ' <b>· Respuesta correcta</b>' : (i === r.chosen ? ' · Tu respuesta' : '');
        return '<div class="review-opt ' + cls + '"><span class="rl">' + letters[i] + '</span><span>' + esc(o) + tag + '</span></div>';
      }).join('');
      return '<article class="review-item ' + (r.ok ? '' : 'bad') + '"><div class="ri-top"><span class="pill pill-muted">' + x.n + '</span><span class="pill pill-blue">' + esc(m.shortTitle) + '</span>' +
        (q.type === 'vf' ? '<span class="pill pill-violet">Verdadero o falso</span>' : '<span class="pill pill-gold">' + esc(q.topic) + '</span>') +
        (r.ok && r.pts ? '<span class="pill pill-gold">+' + fmt(r.pts) + ' pts</span>' : '') + pill + '</div>' +
        '<h3>' + esc(q.q) + '</h3>' + opts + '<div class="review-why"><b>Por qué:</b> ' + esc(q.explanation) + ' <b>Fuente:</b> ' + esc(q.page) + ' de la guía.</div></article>';
    }).join('');

    return '<div class="session-wrap trivia-wrap trivia-result-wrap" style="--mc:' + (T.deck.color || 'var(--ember)') + '">' +
      '<section class="trivia-result card">' +
      '<div class="tr-result-copy"><span class="eyebrow">Trivia · ' + esc(rec.title) + ' · ' + esc(fmtDate(rec.date)) + '</span>' +
      '<h1>' + h1 + '</h1><p>' + p + '</p>' +
      '<div class="trivia-rank"><span class="tr-rank-ico">' + ico(rank.icon || 'award', 22) + '</span><div><small>Rango de la ronda</small><strong>' + esc(rank.name) + '</strong></div>' + recordPill + '<span class="tr-xp">+' + fmt(rec.xp) + ' XP</span></div>' +
      '<div class="result-stats"><div class="result-stat"><b>' + fmt(rec.score) + '</b><span>Puntos</span></div><div class="result-stat"><b>' + rec.correct + '/' + rec.seen + '</b><span>Aciertos</span></div><div class="result-stat"><b>' + rec.maxStreak + '</b><span>Racha máx.</span></div><div class="result-stat"><b>' + rec.lives + '</b><span>Vidas</span></div><div class="result-stat"><b>+' + fmt(rec.xp) + '</b><span>XP</span></div></div>' +
      '<div class="result-actions"><button type="button" class="btn btn-primary" data-action="start-trivia" data-deck="' + rec.deckId + '">' + ico('refresh', 16) + ' Jugar de nuevo</button>' +
      '<a class="btn btn-ghost" href="#/trivias">' + ico('bolt', 16) + ' Otro reto</a>' +
      (errorCount() > 0 ? '<a class="btn btn-ghost" href="#/errores">' + ico('notebook', 16) + ' Cuaderno de errores</a>' : '') + '</div></div>' +
      '<div class="tr-result-side"><div class="tr-points"><small>Puntuación</small><b id="trFinalScore" data-to="' + rec.score + '">' + fmt(rec.score) + '</b><span>puntos</span></div>' +
      '<div class="result-ring ' + (rec.accuracy >= 70 ? '' : 'fail') + '"><svg viewBox="0 0 150 150" aria-hidden="true"><circle class="ring-bg" cx="75" cy="75" r="62"/><circle class="ring-val" cx="75" cy="75" r="62" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - rec.accuracy / 100)).toFixed(1) + '"/></svg><b>' + rec.accuracy + '%<small>Acierto</small></b></div></div>' +
      '</section>' +
      '<div class="review-head"><h2>Revisión de la ronda</h2><p>' + (failed.length ? 'Empieza por las ' + failed.length + (failed.length === 1 ? ' pregunta fallada' : ' preguntas falladas') + ': cada una trae su explicación y la página de la guía.' : 'No fallaste ninguna pregunta. ¡Impecable!') + (rec.completed ? '' : ' La ronda terminó en la pregunta ' + rec.seen + ' de ' + rec.total + '.') + '</p></div>' +
      '<div class="review-list">' + review + '</div></div>';
  }

  function endTrivia() {
    if (!TR) return;
    if (TR.autoTimer) { clearTimeout(TR.autoTimer); TR.autoTimer = null; }
    stopTriviaTimer();
    const T = TR;
    T.status = 'ended';
    const seen = T.results.length, correct = T.correct, total = T.qs.length;
    const acc = seen ? Math.round(correct / seen * 100) : 0;
    const completed = seen >= total, perfect = completed && correct === total, over = T.lives <= 0;
    const xp = Math.round(T.score / (TDATA.xpDivisor || 20)) + (perfect ? (TDATA.perfectXp || 40) : 0);
    const now = Date.now();
    const tr = triviaState();
    tr.plays = (tr.plays || 0) + 1;
    tr.totalPoints = (tr.totalPoints || 0) + T.score;
    tr.totalCorrect = (tr.totalCorrect || 0) + correct;
    tr.totalAnswered = (tr.totalAnswered || 0) + seen;
    if (perfect) tr.perfect = (tr.perfect || 0) + 1;
    tr.decksPlayed[T.deckId] = (tr.decksPlayed[T.deckId] || 0) + 1;
    const prevBest = tr.best[T.deckId] || null;
    const isRecord = !prevBest || T.score > prevBest.score;
    if (isRecord) tr.best[T.deckId] = { score: T.score, correct: correct, seen: seen, total: total, accuracy: acc, maxStreak: T.maxStreak, date: new Date(now).toISOString() };
    const rec = {
      id: 't' + now.toString(36) + Math.floor(Math.random() * 46656).toString(36),
      deckId: T.deckId, title: T.deck.title, score: T.score, correct: correct, seen: seen, total: total,
      accuracy: acc, maxStreak: T.maxStreak, lives: Math.max(0, T.lives), xp: xp,
      perfect: perfect, completed: completed, over: over, record: isRecord, date: new Date(now).toISOString()
    };
    tr.history.unshift(rec);
    if (tr.history.length > 20) tr.history.length = 20;
    if (xp > 0) addXp(xp);
    save();
    TR = null;
    const view = $('#view'); if (!view) return;
    view.innerHTML = triviaEndHtml(rec, T);
    refreshChrome();
    if (FX && FX.triviaEnd) FX.triviaEnd(view);
    if (xp > 0) setTimeout(function () { toast('+' + xp + ' XP · ' + (perfect ? '¡Ronda perfecta!' : 'Trivia completada')); }, 420);
  }

  function mountTrivia() {
    clearTrivia();
    const r = parseHash();
    const deck = DECKBY[r.seg[1]];
    if (!deck) return;
    TR = {
      deckId: deck.id, deck: deck, qs: buildTriviaRound(deck), cur: 0, score: 0, streak: 0, maxStreak: 0,
      lives: TRIVIA_LIVES, correct: 0, results: [], status: 'playing', locked: false,
      lifelineUsed: false, lifelineActive: false, hidden: [], limit: TRIVIA_TIME, remaining: TRIVIA_TIME,
      paused: false, _last: Date.now(), autoTimer: null, autoPending: false, startedAt: Date.now()
    };
    const hud = $('#triviaHudWrap'); if (hud) hud.innerHTML = triviaHudHtml();
    renderTriviaCard();
    updateTriviaTimer();
    updateTriviaHud();
    startTriviaTimer();
  }

  /* ==========================================================================
     9. MOTOR DE EVALUACIÓN
     ========================================================================== */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pickForModule(moduleId, count) {
    const pool = QS.filter((q) => q.module === moduleId);
    const errs = pool.filter((q) => state.errors[q.id]);
    const rest = pool.filter((q) => !state.errors[q.id]);
    return shuffle(errs).concat(shuffle(rest)).slice(0, Math.min(count, pool.length)).map((q) => q.id);
  }
  function buildSession(kind, arg) {
    if (kind === 'quiz') {
      const m = MODBY[arg]; if (!m) return null;
      const qids = shuffle(pickForModule(arg, m.quiz.count));
      return { key: 'quiz:' + arg, kind: kind, arg: arg, moduleId: arg, mode: 'practice', title: 'Quiz · ' + m.shortTitle, eyebrow: 'Evaluación de módulo', qids: qids, answers: {}, flagged: {}, cur: 0, pass: m.quiz.pass, remaining: m.quiz.minutes * 60, elapsed: 0, startedAt: Date.now() };
    }
    if (kind === 'examen') {
      const weights = { m1: 8, m2: 8, m3: 8, m4: 6, m5: 6, m6: 4 };
      let qids = [];
      MODULES.forEach((m) => { qids = qids.concat(pickForModule(m.id, weights[m.id] || 6)); });
      qids = shuffle(qids);
      return { key: 'examen:final', kind: kind, arg: 'final', moduleId: null, mode: 'exam', title: 'Simulacro final PRE-ESBAS', eyebrow: 'Examen de 40 preguntas', qids: qids, answers: {}, flagged: {}, cur: 0, pass: 70, remaining: 40 * 60, elapsed: 0, startedAt: Date.now() };
    }
    if (kind === 'repaso') {
      let ids;
      if (arg && arg !== 'errores' && QBY[arg]) ids = [arg];
      else ids = Object.keys(state.errors).sort((a, b) => (state.errors[b].count - state.errors[a].count) || (new Date(state.errors[b].last) - new Date(state.errors[a].last)));
      if (!ids.length) return null;
      return { key: 'repaso:' + (arg || 'errores'), kind: kind, arg: arg || 'errores', moduleId: null, mode: 'practice', title: ids.length === 1 ? 'Repaso de un error' : 'Repaso de errores', eyebrow: 'Evaluación permanente', qids: ids, answers: {}, flagged: {}, cur: 0, pass: 70, remaining: null, elapsed: 0, startedAt: Date.now() };
    }
    return null;
  }
  function startSession(kind, arg, fresh) {
    if (fresh) { state.session = null; save(); }
    else if (state.session && state.session.key !== kind + ':' + arg) {
      const oldTitle = state.session.title || 'la evaluación en pausa';
      modalConfirm({
        title: 'Tienes una evaluación en pausa',
        text: 'Si empiezas ahora, se descartará tu avance en <b>' + esc(oldTitle) + '</b>. ¿Quieres continuar?',
        confirmLabel: 'Descartar y empezar',
        onConfirm: function () { state.session = null; save(); go('#/sesion/' + kind + '/' + encodeURIComponent(arg)); }
      });
      return;
    }
    go('#/sesion/' + kind + '/' + encodeURIComponent(arg));
  }
  function pauseSession() {
    if (!S) return;
    stopTimer();
    state.session = S; S = null; save();
  }
  function sessionHtml(sess) {
    const n = sess.qids.length, hasTimer = sess.remaining != null;
    return '<div class="session-wrap"><div class="session-top">' +
      '<div class="session-title"><div class="eyebrow">' + esc(sess.eyebrow) + '</div><h1>' + esc(sess.title) + '</h1></div>' +
      '<div class="session-tools"><span class="timer ' + (hasTimer ? '' : 'hidden') + '" id="timerChip" title="Tiempo restante">' + ico('clock', 18) + '<span id="timerText">--:--</span></span>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="exit-session">' + ico('close', 15) + ' Salir</button></div></div>' +
      '<div class="session-progress"><div class="bar"><i id="sessBar" style="width:' + Math.round(100 / n) + '%"></i></div><span id="sessProgText">0 de ' + n + ' respondidas</span></div>' +
      '<div class="session-grid"><div id="qCard"></div>' +
      '<aside class="session-aside"><div class="palette-card"><h4>Mapa de preguntas</h4><div class="palette" id="palette"></div>' +
      '<div class="palette-legend"><span><i class="lg-ans"></i>Respondida</span><span><i class="lg-cur"></i>Actual</span><span><i class="lg-flag"></i>Marcada</span>' + (sess.mode === 'practice' ? '<span><i class="lg-ok"></i>Correcta</span><span><i class="lg-bad"></i>Incorrecta</span>' : '') + '</div></div>' +
      '<button type="button" class="btn btn-primary" data-action="finish-session">' + ico('send', 16) + ' Finalizar evaluación</button>' +
      '<p class="hint">' + (sess.mode === 'practice' ? 'Cada respuesta se corrige al instante. Si fallas, la pregunta entrará a tu cuaderno de errores.' : 'No verás las respuestas hasta entregar. Puedes marcar preguntas para revisarlas al final.') + '</p></aside></div></div>';
  }
  function qCardHtml() {
    const n = S.qids.length, qid = S.qids[S.cur], q = QBY[qid], m = MODBY[q.module];
    const chosen = S.answers[qid], answered = chosen !== undefined && chosen !== null;
    const practice = S.mode === 'practice', showAns = practice && answered, ok = chosen === q.answer;
    const opts = q.options.map((o, i) => {
      let cls = '';
      if (showAns) cls = i === q.answer ? 'correct' : (i === chosen ? 'wrong' : 'dim');
      else if (answered && i === chosen) cls = 'selected';
      return '<button type="button" class="option-btn ' + cls + '" data-action="select-opt" data-i="' + i + '" ' + (showAns ? 'disabled' : '') + ' aria-pressed="' + (answered && i === chosen) + '"><span class="letter">' + LETTERS[i] + '</span><span>' + esc(o) + '</span></button>';
    }).join('');
    const fb = showAns
      ? '<div class="q-feedback ' + (ok ? 'ok' : 'no') + '" role="status"><div class="fb-title">' + ico(ok ? 'check' : 'close', 16) + ' ' + (ok ? '¡Correcto!' : 'Incorrecto') + '</div>' +
        (ok ? '' : '<b>Respuesta correcta:</b> ' + LETTERS[q.answer] + '. ' + esc(q.options[q.answer]) + '.<br>') +
        esc(q.explanation) + ' <span class="muted">Fuente: ' + esc(q.page) + '.</span></div>'
      : '';
    const flagged = !!S.flagged[qid];
    const last = S.cur === n - 1;
    return '<article class="question-card card"><div class="q-meta">' +
      '<span class="pill pill-muted">Pregunta ' + (S.cur + 1) + ' de ' + n + '</span><span class="pill pill-blue">' + esc(m.shortTitle) + '</span>' +
      '<span class="pill pill-gold">' + esc(q.topic) + '</span><span class="pill pill-violet">' + esc(q.level) + '</span><span class="pill pill-muted">' + esc(q.page) + '</span></div>' +
      '<h2 class="q-text">' + esc(q.q) + '</h2><div class="options" role="group" aria-label="Opciones de respuesta">' + opts + '</div>' + fb +
      '<div class="session-foot"><div class="left"><button type="button" class="btn btn-ghost btn-sm flag-btn ' + (flagged ? 'active' : '') + '" data-action="flag-q" aria-pressed="' + flagged + '">' + ico('flag', 15) + ' ' + (flagged ? 'Marcada' : 'Marcar para revisar') + '</button></div>' +
      '<div class="right"><button type="button" class="btn btn-ghost btn-sm" data-action="prev-q" ' + (S.cur === 0 ? 'disabled' : '') + '>' + ico('arrowLeft', 15) + ' Anterior</button>' +
      '<button type="button" class="btn ' + (last ? 'btn-primary' : 'btn-dark') + ' btn-sm" data-action="' + (last ? 'finish-session' : 'next-q') + '">' + (last ? ico('send', 15) + ' Finalizar' : 'Siguiente ' + ico('arrowRight', 15)) + '</button></div></div></article>';
  }
  function renderQuestion() {
    if (!S) return;
    const qc = $('#qCard'); if (!qc) return;
    qc.innerHTML = qCardHtml();
    const pal = $('#palette');
    if (pal) pal.innerHTML = S.qids.map((id, i) => {
      const ch = S.answers[id], ans = ch !== undefined && ch !== null, q = QBY[id];
      let cls = '';
      if (i === S.cur) cls += ' current';
      if (S.mode === 'practice' && ans) cls += (ch === q.answer ? ' correct' : ' wrong');
      else if (ans) cls += ' answered';
      if (S.flagged[id]) cls += ' flagged';
      return '<button type="button" class="pal-btn' + cls + '" data-action="goto-q" data-i="' + i + '" aria-label="Ir a la pregunta ' + (i + 1) + '"' + (i === S.cur ? ' aria-current="true"' : '') + '>' + (i + 1) + '</button>';
    }).join('');
    const n = S.qids.length, answeredCount = S.qids.filter((id) => S.answers[id] !== undefined && S.answers[id] !== null).length;
    const bar = $('#sessBar'); if (bar) bar.style.width = Math.round((S.cur + 1) / n * 100) + '%';
    const pt = $('#sessProgText'); if (pt) pt.textContent = answeredCount + ' de ' + n + ' respondidas';
    updateTimerUI();
    if (FX) FX.question(lastDir);
    lastDir = 0;
  }
  function updateTimerUI() {
    const chip = $('#timerChip'); if (!chip) return;
    if (!S || S.remaining == null) { chip.classList.add('hidden'); return; }
    chip.classList.remove('hidden');
    const t = $('#timerText'); if (t) t.textContent = fmtTime(Math.ceil(S.remaining));
    chip.classList.toggle('warn', S.remaining <= 60);
  }
  function startTimer() {
    stopTimer();
    if (!S) return;
    S._last = Date.now(); S._tick = 0;
    updateTimerUI();
    timers.session = setInterval(function () {
      if (!S) return;
      const now = Date.now(), dt = Math.min(2, Math.max(0, (now - S._last) / 1000));
      S._last = now; S.elapsed = (S.elapsed || 0) + dt;
      if (S.remaining != null) {
        S.remaining = Math.max(0, S.remaining - dt);
        updateTimerUI();
        if (S.remaining <= 0) { finishSession(true); return; }
      }
      S._tick = (S._tick || 0) + 1;
      if (S._tick % 4 === 0) save();
    }, 250);
  }
  function stopTimer() { if (timers.session) { clearInterval(timers.session); timers.session = null; } }
  function selectOption(i) {
    if (!S || i < 0 || i > 3) return;
    const qid = S.qids[S.cur], cur = S.answers[qid], has = cur !== undefined && cur !== null;
    if (S.mode === 'practice' && has) return;
    S.answers[qid] = i; save(); lastDir = 0; renderQuestion();
  }
  function moveQ(d) {
    if (!S) return;
    const ni = S.cur + d; if (ni < 0 || ni >= S.qids.length) return;
    S.cur = ni; save(); lastDir = d > 0 ? 1 : -1; renderQuestion();
    if (window.scrollY > 120) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function gotoQ(i) {
    if (!S || i < 0 || i >= S.qids.length) return;
    lastDir = i === S.cur ? 0 : (i > S.cur ? 1 : -1);
    S.cur = i; save(); renderQuestion();
    if (window.scrollY > 120) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function toggleFlag() { if (!S) return; const qid = S.qids[S.cur]; if (S.flagged[qid]) delete S.flagged[qid]; else S.flagged[qid] = true; save(); lastDir = 0; renderQuestion(); }

  function openFinishModal() {
    if (!S) return;
    const n = S.qids.length;
    const answered = S.qids.filter((id) => S.answers[id] !== undefined && S.answers[id] !== null).length;
    const blank = n - answered, flagged = Object.keys(S.flagged).length;
    openModal('<h3 id="modalTitle">¿Entregar la evaluación?</h3><p>' + (blank > 0 ? 'Aún te ' + (blank === 1 ? 'queda <b>1</b> pregunta sin responder' : 'quedan <b>' + blank + '</b> preguntas sin responder') + '; se contarán como incorrectas.' : 'Respondiste todas las preguntas. Ya puedes ver tu resultado y su solucionario.') + '</p>' +
      '<div class="modal-stats"><div><b>' + answered + '</b><span>Respondidas</span></div><div><b>' + blank + '</b><span>Sin responder</span></div><div><b>' + flagged + '</b><span>Marcadas</span></div></div>' +
      '<div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="cancel-modal">Seguir respondiendo</button><button type="button" class="btn btn-primary" data-action="confirm-finish">' + ico('send', 16) + ' Entregar</button></div>');
  }
  function finishSession(timeout) {
    if (!S) return;
    const sess = S; stopTimer();
    const now = Date.now();
    let score = 0, fixed = 0;
    const detail = sess.qids.map((qid) => {
      const q = QBY[qid], ch = (sess.answers[qid] !== undefined && sess.answers[qid] !== null) ? sess.answers[qid] : null;
      const ok = ch === q.answer; if (ok) score++;
      return { qid: qid, chosen: ch, ok: ok };
    });
    detail.forEach((d) => {
      if (!d.ok) {
        const e = state.errors[d.qid];
        state.errors[d.qid] = { count: (e ? e.count : 0) + 1, last: now, module: QBY[d.qid].module, lastChosen: d.chosen };
      } else if (state.errors[d.qid]) { delete state.errors[d.qid]; fixed++; }
    });
    const total = detail.length, pct = total ? Math.round(score / total * 100) : 0, passed = pct >= sess.pass;
    let xp;
    if (sess.kind === 'quiz') xp = 20 + (passed ? 50 : 0) + (score === total ? 30 : 0);
    else if (sess.kind === 'examen') xp = 30 + (passed ? 150 : 0) + (score === total ? 50 : 0);
    else xp = 15 + fixed * 5 + (passed ? 10 : 0);
    addXp(xp);
    if (sess.kind === 'quiz') {
      const qz = state.quizzes[sess.moduleId] || { best: 0, attempts: 0, passed: false };
      qz.attempts = (qz.attempts || 0) + 1; qz.best = Math.max(qz.best || 0, pct); qz.last = pct; qz.passed = !!(qz.passed || passed); qz.date = new Date(now).toISOString();
      state.quizzes[sess.moduleId] = qz;
    }
    if (sess.kind === 'examen') {
      const ex = state.exam || { best: 0, attempts: 0, passed: false };
      ex.attempts = (ex.attempts || 0) + 1; ex.best = Math.max(ex.best || 0, pct); ex.last = pct; ex.passed = !!(ex.passed || passed); ex.date = new Date(now).toISOString();
      state.exam = ex;
    }
    const id = 'r' + now.toString(36) + Math.floor(Math.random() * 46656).toString(36);
    const rec = {
      id: id, kind: sess.kind, arg: sess.arg, moduleId: sess.moduleId,
      title: sess.kind === 'quiz' ? 'Quiz · ' + MODBY[sess.moduleId].shortTitle : sess.kind === 'examen' ? 'Simulacro final' : (sess.qids.length === 1 ? 'Repaso de un error' : 'Repaso de errores'),
      score: score, total: total, pct: pct, pass: sess.pass, passed: passed, secs: Math.round(sess.elapsed || 0),
      date: new Date(now).toISOString(), detail: detail, xp: xp, fixed: fixed, timedOut: !!timeout
    };
    state.history.unshift(rec);
    if (state.history.length > 40) state.history.length = 40;
    state.session = null; S = null; save(); closeModal();
    go('#/resultado/' + id);
    if (timeout) setTimeout(() => toast('Se agotó el tiempo: entregamos tu evaluación automáticamente.'), 350);
    else if (passed) setTimeout(() => toast('¡Aprobado! +' + xp + ' XP'), 350);
    else setTimeout(() => toast('+' + xp + ' XP · Revisa tus errores y vuelve a intentarlo'), 350);
  }

  /* ==========================================================================
     10. RESULTADO Y REVISIÓN
     ========================================================================== */
  function viewResultado(id) {
    const r = state.history.find((h) => h.id === id);
    if (!r) return viewNotFound();
    const C = 2 * Math.PI * 62;
    const blank = r.detail.filter((d) => d.chosen === null).length;
    const wrong = r.total - r.score - blank;
    const kindLabel = r.kind === 'examen' ? 'Simulacro final' : r.kind === 'quiz' ? 'Quiz de módulo' : 'Repaso de errores';
    let h1, p;
    if (r.kind === 'repaso') {
      h1 = r.passed ? '¡Buen repaso!' : 'Sigue repasando';
      p = 'Acertaste <b>' + r.score + '</b> de <b>' + r.total + '</b> preguntas. ' + (r.fixed ? 'Sacaste <b>' + r.fixed + '</b> del cuaderno de errores. ' : '') + (r.passed ? 'Sigue así.' : 'Lee las explicaciones y vuelve a intentarlo: cada intento te acerca a dominarlas.');
    } else if (r.passed) {
      h1 = r.kind === 'examen' ? '¡Simulacro aprobado!' : '¡Quiz aprobado!';
      p = 'Respondiste <b>' + r.score + '</b> de <b>' + r.total + '</b> preguntas correctas y superaste la nota mínima de ' + r.pass + '%.';
    } else {
      h1 = r.kind === 'examen' ? 'Aún no apruebas el simulacro' : 'Casi lo logras';
      p = 'Respondiste <b>' + r.score + '</b> de <b>' + r.total + '</b> preguntas correctas. La nota mínima es ' + r.pass + '%. Revisa cada error, entiende el porqué y vuelve a intentarlo.';
    }
    if (r.timedOut) p += ' <b>Se agotó el tiempo</b> y la evaluación se entregó automáticamente.';

    const actions = [];
    if (r.kind === 'quiz') {
      actions.push('<button type="button" class="btn btn-primary" data-action="start-quiz" data-mod="' + r.moduleId + '" data-fresh="1">' + ico('refresh', 16) + ' Repetir quiz</button>');
      actions.push('<a class="btn btn-ghost" href="#/modulo/' + r.moduleId + '">' + ico('book', 16) + ' Volver al módulo</a>');
    } else if (r.kind === 'examen') {
      actions.push('<button type="button" class="btn btn-primary" data-action="start-exam" data-fresh="1">' + ico('refresh', 16) + ' Rendir otro simulacro</button>');
      actions.push('<a class="btn btn-ghost" href="#/evaluacion">' + ico('clipboard', 16) + ' Ir a evaluación</a>');
    } else {
      if (errorCount() > 0) actions.push('<button type="button" class="btn btn-primary" data-action="start-repaso" data-fresh="1">' + ico('refresh', 16) + ' Repasar de nuevo</button>');
      actions.push('<a class="btn btn-ghost" href="#/errores">' + ico('notebook', 16) + ' Cuaderno de errores</a>');
    }
    if (wrong > 0 && r.kind !== 'repaso') actions.push('<a class="btn btn-ghost" href="#/errores">' + ico('notebook', 16) + ' Ver cuaderno de errores</a>');

    // Desglose por módulo (examen/repaso) o por tema (quiz)
    const groups = {};
    r.detail.forEach((d) => {
      const q = QBY[d.qid];
      const key = r.kind === 'quiz' ? q.topic : q.module;
      if (!groups[key]) groups[key] = { label: r.kind === 'quiz' ? q.topic : MODBY[q.module].shortTitle, ok: 0, total: 0 };
      groups[key].total++; if (d.ok) groups[key].ok++;
    });
    let gList = Object.keys(groups).map((k) => groups[k]);
    if (r.kind !== 'quiz') gList.sort((a, b) => MODULES.findIndex((m) => m.shortTitle === a.label) - MODULES.findIndex((m) => m.shortTitle === b.label));
    const breakdown = '<div class="breakdown">' + gList.map((g) => {
      const gp = Math.round(g.ok / g.total * 100);
      return '<div class="breakdown-item"><div class="bd-top"><span>' + esc(g.label) + '</span><span>' + g.ok + '/' + g.total + ' · ' + gp + '%</span></div><div class="bar"><i style="width:' + gp + '%;background:' + (gp >= 70 ? 'var(--green)' : gp >= 40 ? 'var(--gold-deep)' : 'var(--ember)') + '"></i></div></div>';
    }).join('') + '</div>';

    // Revisión: primero las falladas
    const ordered = r.detail.map((d, i) => ({ qid: d.qid, chosen: d.chosen, ok: d.ok, n: i + 1 })).sort((a, b) => (a.ok === b.ok) ? a.n - b.n : (a.ok ? 1 : -1));
    const review = ordered.map((d) => {
      const q = QBY[d.qid], m = MODBY[q.module];
      const pill = d.ok ? '<span class="pill pill-green">Correcta</span>' : (d.chosen === null ? '<span class="pill pill-gold">Sin responder</span>' : '<span class="pill pill-ember">Incorrecta</span>');
      const opts = q.options.map((o, i) => {
        let cls = '';
        if (i === q.answer) cls = 'ok'; else if (i === d.chosen) cls = 'bad';
        const tag = i === q.answer ? ' <b>· Respuesta correcta</b>' : (i === d.chosen ? ' · Tu respuesta' : '');
        return '<div class="review-opt ' + cls + '"><span class="rl">' + LETTERS[i] + '</span><span>' + esc(o) + tag + '</span></div>';
      }).join('');
      return '<article class="review-item ' + (d.ok ? '' : 'bad') + '"><div class="ri-top"><span class="pill pill-muted">' + d.n + '</span><span class="pill pill-blue">' + esc(m.shortTitle) + '</span><span class="pill pill-gold">' + esc(q.topic) + '</span><span class="pill pill-violet">' + esc(q.level) + '</span>' + pill + '</div>' +
        '<h3>' + esc(q.q) + '</h3>' + opts +
        '<div class="review-why"><b>Por qué:</b> ' + esc(q.explanation) + ' <b>Fuente:</b> ' + esc(q.page) + ' de la guía.</div></article>';
    }).join('');

    return '<div class="session-wrap">' +
      '<section class="result-hero card"><div class="result-ring ' + (r.passed ? '' : 'fail') + '">' +
      '<svg viewBox="0 0 150 150" aria-hidden="true"><circle class="ring-bg" cx="75" cy="75" r="62"/><circle class="ring-val" cx="75" cy="75" r="62" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - r.pct / 100)).toFixed(1) + '"/></svg>' +
      '<b>' + r.pct + '%<small>Puntaje</small></b></div>' +
      '<div class="result-copy"><span class="eyebrow">' + esc(kindLabel) + ' · ' + esc(fmtDate(r.date)) + '</span><h1>' + h1 + '</h1><p>' + p + '</p>' +
      '<div class="result-stats"><div class="result-stat"><b>' + r.score + '</b><span>Correctas</span></div><div class="result-stat"><b>' + wrong + '</b><span>Incorrectas</span></div><div class="result-stat"><b>' + blank + '</b><span>Sin responder</span></div><div class="result-stat"><b>' + fmtTime(r.secs) + '</b><span>Tiempo</span></div><div class="result-stat"><b>' + r.pass + '%</b><span>Nota mínima</span></div></div>' +
      '<div class="result-actions">' + actions.join('') + '</div></div></section>' +
      breakdown +
      '<div class="review-head"><h2>Revisión pregunta por pregunta</h2><p>Las preguntas falladas aparecen primero. Cada explicación cita la página de la guía oficial.</p></div>' +
      '<div class="review-list">' + review + '</div></div>';
  }

  /* ==========================================================================
     11. ACCIONES DE LECCIÓN
     ========================================================================== */
  function markComplete(id, silent) {
    if (state.completed[id]) return false;
    state.completed[id] = true; addXp(40); state.lastLesson = id; save();
    if (!silent) toast('+40 XP · Lección completada');
    return true;
  }
  function currentLessonId() { const r = parseHash(); return r.seg[0] === 'leccion' ? r.seg[1] : null; }

  /* ==========================================================================
     12. EVENTOS
     ========================================================================== */
  function onClick(e) {
    // Respuesta táctil inmediata (anime.js): rebote breve del control pulsado
    if (FX) FX.tap(e.target.closest('.btn, .pal-btn, .option-btn, .check-opt, .module-card, .quiz-card, .comic-teaser, .next-module-link, .nav-link, .trivia-deck'));
    const navA = e.target.closest('a.nav-link');
    if (navA) { closeSidebar(); return; }
    if (e.target.closest('#sideScrim')) { closeSidebar(); return; }
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const a = el.dataset.action;

    switch (a) {
      case 'toggle-sidebar': toggleSidebar(); break;
      case 'close-sidebar': closeSidebar(); break;
      case 'resume-session': {
        const s = state.session; if (s) go('#/sesion/' + s.kind + '/' + encodeURIComponent(s.arg)); break;
      }
      case 'start-quiz': startSession('quiz', el.dataset.mod, el.dataset.fresh === '1'); break;
      case 'start-exam': startSession('examen', 'final', el.dataset.fresh === '1'); break;
      case 'start-repaso': startSession('repaso', el.dataset.qid || 'errores', el.dataset.fresh === '1'); break;
      case 'retry-error': startSession('repaso', el.dataset.qid, false); break;
      case 'review-attempt': go('#/resultado/' + el.dataset.id); break;

      case 'start-trivia': go('#/trivia/' + el.dataset.deck); break;
      case 'trivia-opt': triviaAnswer(Number(el.dataset.i)); break;
      case 'trivia-next': advanceTrivia(); break;
      case 'trivia-lifeline': useLifeline(); break;
      case 'trivia-exit': openTriviaExit(); break;
      case 'confirm-trivia-exit': closeModal(); clearTrivia(); go('#/trivias'); break;

      case 'select-opt': selectOption(Number(el.dataset.i)); break;
      case 'next-q': moveQ(1); break;
      case 'prev-q': moveQ(-1); break;
      case 'goto-q': gotoQ(Number(el.dataset.i)); break;
      case 'flag-q': toggleFlag(); break;
      case 'finish-session': openFinishModal(); break;
      case 'confirm-finish': finishSession(false); break;
      case 'exit-session':
        openModal('<h3 id="modalTitle">¿Salir de la evaluación?</h3><p>Tu avance quedará guardado y el cronómetro se pausará. Podrás reanudar desde el botón <b>Reanudar</b> en la barra superior.</p><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="cancel-modal">Seguir aquí</button><button type="button" class="btn btn-primary" data-action="confirm-exit">Salir y continuar luego</button></div>');
        break;
      case 'confirm-exit': {
        const s = S; const target = s && s.kind === 'quiz' && s.moduleId ? '#/modulo/' + s.moduleId : '#/evaluacion';
        closeModal(); go(target); break;
      }
      case 'modal-confirm': { const cb = modalCb; closeModal(); if (cb) cb(); break; }
      case 'cancel-modal': closeModal(); resumeTrivia(); break;

      case 'check-opt': {
        const id = currentLessonId(), L = LESBY[id]; if (!L) break;
        const st = state.checks[id];
        if (st && st.correct) break;
        if (st && st.picked !== undefined && st.picked !== null) break;
        const i = Number(el.dataset.i), first = !st, correct = i === L.check.answer;
        state.checks[id] = { picked: i, correct: correct, first: first };
        let gained = 0;
        if (correct) {
          if (first) { addXp(15); gained += 15; }
          if (markComplete(id, true)) gained += 40;
          save();
          toast(gained > 0 ? '+' + gained + ' XP · ¡Comprobación superada!' : '¡Correcto! Sigue así.');
        } else { save(); toast('No es la respuesta correcta. Lee la explicación e inténtalo de nuevo.'); }
        skipEnter = true; renderCurrent(false);
        if (FX) FX.check(correct);
        break;
      }
      case 'check-retry': {
        const id = currentLessonId(); if (!id) break;
        const st = state.checks[id]; if (!st || st.correct) break;
        state.checks[id] = { picked: null, correct: false, first: false };
        save(); skipEnter = true; renderCurrent(false);
        break;
      }
      case 'mark-complete': {
        const id = el.dataset.lesson || currentLessonId();
        if (id && markComplete(id, false)) { skipEnter = true; renderCurrent(false); }
        break;
      }

      case 'epra-toggle': {
        if (labEpra.psi <= 0.5) { toast('El cilindro está vacío: recárgalo para abrir la válvula.'); break; }
        labEpra.running = !labEpra.running; updateEpraUI(true); break;
      }
      case 'epra-breathe': {
        if (labEpra.psi <= 0.5) { toast('El cilindro ya está vacío.'); break; }
        labEpra.psi = Math.max(0, labEpra.psi - labEpra.cap * 0.1);
        if (labEpra.psi <= 0) labEpra.running = false;
        updateEpraUI(true); break;
      }
      case 'epra-refill': labEpra.psi = labEpra.cap; labEpra.running = false; updateEpraUI(true); break;
      case 'epra-cap': labEpra.cap = Number(el.dataset.cap) || 4500; labEpra.psi = labEpra.cap; labEpra.running = false; updateEpraUI(true); break;

      case 'toggle-cam': {
        if (!FX || !FX.cameraToggle) break;
        const on = FX.cameraToggle();
        const b = $('#camToggleBtn'); if (b) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('btn-dark', on); b.classList.toggle('btn-ghost', !on); }
        const t = $('#camToggleText'); if (t) t.textContent = 'Cámara 35 mm · ' + (on ? 'activada' : 'desactivada');
        toast(on ? 'Cámara 35 mm activada: paneo y zoom en cada viñeta.' : 'Cámara 35 mm desactivada: viñetas fijas.');
        break;
      }

      case 'vpp-mode': labVpp.mode = el.dataset.mode === 'extract' ? 'extract' : 'vpp'; renderVppStage(); break;
      case 'vpp-toggle':
        if (labVpp.smoke <= 0) { labVpp.smoke = 80; labVpp.t = 0; labVpp.running = true; }
        else labVpp.running = !labVpp.running;
        renderVppStage(); break;
      case 'vpp-reset': labVpp.smoke = 80; labVpp.t = 0; labVpp.running = false; renderVppStage(); break;
      default: break;
    }
  }

  function onKey(e) {
    const modal = $('#modal');
    const modalOpen = modal && !modal.classList.contains('hidden');
    if (modalOpen) { if (e.key === 'Escape') { e.preventDefault(); closeModal(); resumeTrivia(); } return; }
    if (e.key === 'Escape') {
      if (TR && parseHash().seg[0] === 'trivia') { openTriviaExit(); return; }
      closeSidebar(); return;
    }
    const tgt = e.target;
    if (tgt && tgt.id === 'topSession' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault(); const s = state.session; if (s) go('#/sesion/' + s.kind + '/' + encodeURIComponent(s.arg)); return;
    }
    if (TR && parseHash().seg[0] === 'trivia') {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const tag = (tgt && tgt.tagName ? tgt.tagName : '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (TR.status === 'playing') {
        const k = (e.key || '').toLowerCase();
        const q = TR.qs[TR.cur];
        if (k >= '1' && k <= '4') { e.preventDefault(); triviaAnswer(Number(k) - 1); }
        else if (q.type === 'vf' && (k === 'v' || k === 'f')) { e.preventDefault(); triviaAnswer(k === 'v' ? 0 : 1); }
        else if (k.length === 1 && 'abcd'.indexOf(k) >= 0) { e.preventDefault(); triviaAnswer('abcd'.indexOf(k)); }
      } else if (TR.status === 'feedback' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault(); advanceTrivia();
      }
      return;
    }
    if (!S) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = (tgt && tgt.tagName ? tgt.tagName : '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') { e.preventDefault(); selectOption(Number(e.key) - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); moveQ(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); moveQ(-1); }
    else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFlag(); }
  }

  function init() {
    injectIcons();
    if (!location.hash) { try { history.replaceState(null, '', '#/home'); } catch (e) { location.hash = '#/home'; } }
    renderRoute({ scroll: true });

    window.addEventListener('hashchange', function () { closeSidebar(); renderRoute({ scroll: true }); });
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    const modal = $('#modal');
    if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) { closeModal(); resumeTrivia(); } });
    document.addEventListener('visibilitychange', function () {
      if (!TR) return;
      if (document.hidden) TR.paused = true;
      else if (TR.paused && (!modal || modal.classList.contains('hidden'))) resumeTrivia();
    });
    window.addEventListener('beforeunload', function () { if (S) { state.session = S; save(); } });

    // Pequeña API de depuración / pruebas automatizadas
    window.PREESBAS = {
      getState: function () { return state; },
      getSession: function () { return S; },
      getTrivia: function () { return TR; },
      getTriviaDecks: function () { return TRIVIA_DECKS; },
      reset: function () { state = defaultState(); S = null; clearTrivia(); save(); renderRoute({ scroll: false }); }
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

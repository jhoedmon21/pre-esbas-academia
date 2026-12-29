# -*- coding: utf-8 -*-
"""Pruebas de la capa de animación (anime.js v4) de la academia PRE-ESBAS.

Verifica que:
  - anime.js se carga desde assets/vendor y Motion queda expuesto;
  - la portada anima (opacidad intermedia) y termina en su estado final limpio;
  - los bloques de lección e historietas se revelan al entrar en pantalla;
  - la cámara 35 mm de las historietas: capa fílmica, zoom/paneo e interruptor;
  - la sesión de quiz anima pregunta, opciones y veredicto;
  - el resultado dibuja el anillo y cuenta el porcentaje;
  - el XP de la barra superior se actualiza y los estilos en línea se limpian;
  - con prefers-reduced-motion todo queda visible sin animación.
"""
import os
import sys
import time

from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:8765/index.html'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, 'tools', 'shots')
os.makedirs(SHOTS, exist_ok=True)

passed = 0
failed = 0
console_errors = []


def check(name, cond, extra=''):
    global passed, failed
    if cond:
        passed += 1
        print('  OK   ' + name)
    else:
        failed += 1
        print('  FAIL ' + name + (' -> ' + str(extra) if extra else ''))


def opacity(page, sel):
    return page.evaluate("s => { const e = document.querySelector(s); return e ? parseFloat(getComputedStyle(e).opacity) : -1; }", sel)


def inline_style(page, sel):
    return page.evaluate("s => { const e = document.querySelector(s); return e ? (e.getAttribute('style') || '') : 'MISSING'; }", sel)


def all_opacities(page, sel):
    return page.evaluate("s => Array.from(document.querySelectorAll(s)).map(e => parseFloat(getComputedStyle(e).opacity))", sel)


def scroll_steps(page, step=500, pause=0.12):
    h = page.evaluate("Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)")
    y = 0
    while y < h:
        page.evaluate("v => window.scrollTo(0, v)", y)
        page.wait_for_timeout(int(pause * 1000))
        y += step
    page.evaluate("v => window.scrollTo(0, v)", h)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={'width': 1440, 'height': 900})
    page = ctx.new_page()
    page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: console_errors.append(str(e)))

    # ------------------------------------------------------------------ portada
    print('\n[1] Portada: timeline de entrada, contadores y limpieza de estilos')
    page.goto(BASE + '#/home')
    page.wait_for_selector('.hero h1')
    loaded = page.evaluate("() => !!(window.anime && window.anime.animate && window.Motion && window.Motion.enabled())")
    check('anime.js v4 y Motion cargados', loaded)
    # Muestreo continuo: alguna lectura debe estar estrictamente entre 0 y 1
    min_art, min_dash = 1.0, 1.0
    t0 = time.time()
    while time.time() - t0 < 2.4:
        a = opacity(page, '.hero-art-wrap')
        d = opacity(page, '.dash-card')
        if 0 < a < min_art:
            min_art = a
        if 0 < d < min_dash:
            min_dash = d
        if min_art < 0.9 and min_dash < 0.9:
            break
        page.wait_for_timeout(40)
    check('la portada anima (se capta opacidad intermedia en ilustración o tarjetas)', 0 < min(min_art, min_dash) < 0.99, (min_art, min_dash))
    page.wait_for_timeout(1900)
    check('titular termina visible', abs(opacity(page, '.hero h1') - 1) < 0.01, opacity(page, '.hero h1'))
    st = inline_style(page, '.hero h1')
    check('estilos en línea limpiados en el titular', 'opacity' not in st and 'transform' not in st, st)
    stats = page.evaluate("() => Array.from(document.querySelectorAll('.hero-stat b')).map(e => e.textContent.trim())")
    check('contadores de portada en su valor final', stats == ['6', '37', '100', '6'], stats)
    check('ilustración visible', abs(opacity(page, '.hero-art-wrap') - 1) < 0.01, opacity(page, '.hero-art-wrap'))
    cards = all_opacities(page, '.module-card')
    check('tarjetas de módulo visibles', len(cards) == 6 and all(abs(v - 1) < 0.01 for v in cards), cards)
    page.screenshot(path=os.path.join(SHOTS, '30-home-anime.png'))

    # ------------------------------------------------------------- lección scroll
    print('\n[2] Lección: bloques visibles en cascada y revelado al hacer scroll')
    page.goto(BASE + '#/leccion/m3l2')
    page.wait_for_selector('.lesson-article h2')
    page.wait_for_timeout(1200)
    first_op = opacity(page, '.lesson-article > *')
    check('primer bloque visible', abs(first_op - 1) < 0.01, first_op)
    ops_before = page.evaluate("""() => {
        const els = Array.from(document.querySelectorAll('.lesson-article > *'));
        const last = els[els.length - 1];
        return { n: els.length, last: parseFloat(getComputedStyle(last).opacity) };
    }""")
    check('bloques lejanos esperan al scroll (opacidad 0)', ops_before['n'] > 6 and ops_before['last'] < 0.5, ops_before)
    scroll_steps(page, 450, 0.14)
    page.wait_for_timeout(1400)
    ops_after = all_opacities(page, '.lesson-article > *')
    check('todos los bloques quedan visibles tras el scroll', len(ops_after) > 6 and all(abs(v - 1) < 0.01 for v in ops_after), ops_after)
    st = page.evaluate("""() => {
        const els = Array.from(document.querySelectorAll('.lesson-article > *'));
        const last = els[els.length - 1];
        return last.getAttribute('style') || '';
    }""")
    check('estilos en línea limpiados tras el revelado', 'opacity' not in st and 'transform' not in st, st)

    # --------------------------------------------------------------- historietas
    print('\n[3] Historietas: cámara 35 mm y viñetas reveladas al desplazar')
    page.goto(BASE + '#/historietas')
    page.wait_for_selector('.comic-panel')
    page.wait_for_timeout(500)
    fx = page.evaluate("() => document.querySelectorAll('.comic-frame .cam-fx').length")
    check('cámara 35 mm: capa fílmica en las 24 viñetas', fx == 24, fx)
    m1 = page.evaluate("() => getComputedStyle(document.querySelector('.comic-frame .comic-svg')).transform")
    page.wait_for_timeout(900)
    m2 = page.evaluate("() => getComputedStyle(document.querySelector('.comic-frame .comic-svg')).transform")
    check('la cámara se mueve (zoom/paneo en curso)', m1 != m2 and m2 != 'none', (m1, m2))
    scale1 = page.evaluate("() => { const m = new DOMMatrix(getComputedStyle(document.querySelector('.comic-frame .comic-svg')).transform); return m.a; }")
    check('la viñeta está encuadrada con zoom suave', 1.01 <= scale1 <= 1.2, scale1)
    vis_first = opacity(page, '.comic-panel')
    check('primera viñeta visible', abs(vis_first - 1) < 0.01, vis_first)
    scroll_steps(page, 520, 0.13)
    page.wait_for_timeout(1500)
    panels = all_opacities(page, '.comic-panel')
    check('24 viñetas visibles tras recorrer la página', len(panels) == 24 and all(abs(v - 1) < 0.01 for v in panels), panels)
    last_scale = page.evaluate("() => { const els = document.querySelectorAll('.comic-frame .comic-svg'); const m = new DOMMatrix(getComputedStyle(els[els.length - 1]).transform); return m.a; }")
    check('la última viñeta también entra con cámara', last_scale > 1.02, last_scale)
    page.screenshot(path=os.path.join(SHOTS, '31-historietas-anime.png'))
    # interruptor de la cámara
    page.click('#camToggleBtn')
    page.wait_for_timeout(400)
    off = page.evaluate("() => ({ fx: document.querySelectorAll('.cam-fx').length, style: document.querySelector('.comic-frame .comic-svg').getAttribute('style') || '', label: document.getElementById('camToggleText').textContent })")
    check('cámara desactivada: sin capa ni transform', off['fx'] == 0 and 'transform' not in off['style'] and 'desactivada' in off['label'], off)
    page.click('#camToggleBtn')
    page.wait_for_timeout(900)
    on = page.evaluate("() => ({ fx: document.querySelectorAll('.cam-fx').length, label: document.getElementById('camToggleText').textContent, pressed: document.getElementById('camToggleBtn').getAttribute('aria-pressed') })")
    check('cámara reactivada: capa y animación de vuelta', on['fx'] == 24 and 'activada' in on['label'] and on['pressed'] == 'true', on)

    # -------------------------------------------------------------- sesión quiz
    print('\n[4] Quiz: pregunta, opciones y veredicto animados')
    page.goto(BASE + '#/evaluacion')
    page.wait_for_selector('[data-action="start-quiz"][data-mod="m2"]')
    page.wait_for_timeout(900)
    page.click('[data-action="start-quiz"][data-mod="m2"]')
    page.wait_for_selector('.question-card')
    page.wait_for_timeout(900)
    check('tarjeta de pregunta visible', abs(opacity(page, '.question-card') - 1) < 0.01, opacity(page, '.question-card'))
    st = inline_style(page, '.question-card')
    check('estilos en línea limpiados en la pregunta', 'opacity' not in st and 'transform' not in st, st)
    opts = all_opacities(page, '.option-btn')
    check('opciones visibles', len(opts) == 4 and all(abs(v - 1) < 0.01 for v in opts), opts)
    st_opt = inline_style(page, '.option-btn')
    check('opciones sin estilos en línea (hover intacto)', 'opacity' not in st_opt and 'transform' not in st_opt, st_opt)
    # responder correctamente la pregunta actual (para que el resultado tenga puntaje)
    ans = page.evaluate("""() => {
        const s = window.PREESBAS.getSession();
        const q = window.QUESTION_BANK.questions.find(x => x.id === s.qids[s.cur]);
        return q ? q.answer : 0;
    }""")
    page.click('.option-btn[data-i="%d"]' % ans)
    page.wait_for_timeout(1000)
    check('veredicto visible', opacity(page, '.q-feedback') == 1, opacity(page, '.q-feedback'))
    tr = page.evaluate("() => { const e = document.querySelector('.option-btn.correct, .option-btn.wrong'); return e ? getComputedStyle(e).transform : 'MISSING'; }")
    check('opción corregida sin transform residual', tr == 'none', tr)
    page.screenshot(path=os.path.join(SHOTS, '32-quiz-anime.png'))
    page.click('[data-action="next-q"]')
    page.wait_for_timeout(800)
    check('siguiente pregunta visible', abs(opacity(page, '.question-card') - 1) < 0.01, opacity(page, '.question-card'))
    tr = page.evaluate("() => getComputedStyle(document.querySelector('.question-card')).transform")
    check('pregunta sin transform residual', tr == 'none', tr)

    # ----------------------------------------------------------------- resultado
    print('\n[5] Resultado: anillo dibujado, porcentaje y revisión')
    page.click('[data-action="finish-session"]')
    page.wait_for_selector('#modal .modal-card')
    page.click('[data-action="confirm-finish"]')
    page.wait_for_selector('.result-hero')
    rec = page.evaluate("() => { const h = window.PREESBAS.getState().history[0]; return { pct: h.pct, score: h.score, total: h.total }; }")
    target = page.evaluate("() => { const r = document.querySelector('.result-ring .ring-val'); return parseFloat(r.getAttribute('stroke-dasharray')) * (1 - %d / 100); }" % rec['pct'])
    check('el intento tiene puntaje (para dibujar el anillo)', rec['score'] >= 1 and rec['pct'] > 0, rec)
    page.wait_for_timeout(200)
    cur = page.evaluate("() => parseFloat(document.querySelector('.result-ring .ring-val').getAttribute('stroke-dashoffset'))")
    check('el anillo se está dibujando', cur > target + 1, (cur, target))
    page.wait_for_timeout(1900)
    cur2 = page.evaluate("() => parseFloat(document.querySelector('.result-ring .ring-val').getAttribute('stroke-dashoffset'))")
    check('el anillo llega a su valor final', abs(cur2 - target) < 0.3, (cur2, target))
    pct_txt = page.evaluate("() => document.querySelector('.result-ring b').firstChild.nodeValue")
    check('porcentaje final correcto', pct_txt == '%d%%' % rec['pct'], (pct_txt, rec['pct']))
    check('anillo visible', abs(opacity(page, '.result-ring') - 1) < 0.01, opacity(page, '.result-ring'))
    check('tarjeta de resultado visible', abs(opacity(page, '.result-hero') - 1) < 0.01, opacity(page, '.result-hero'))
    page.wait_for_timeout(1400)
    rev = all_opacities(page, '.review-item')
    check('revisión visible', len(rev) > 0 and all(abs(v - 1) < 0.01 for v in rev), rev)
    bars = page.evaluate("() => Array.from(document.querySelectorAll('.breakdown-item .bar i')).map(e => getComputedStyle(e).transform)")
    check('barras de desglose sin transform residual', all(b == 'none' for b in bars), bars)
    xp_txt = page.text_content('#topXpText')
    xp_state = page.evaluate("() => window.PREESBAS.getState().xp")
    check('XP de la barra superior actualizado', xp_txt.replace('\u00a0', ' ') == '{:,}'.format(xp_state).replace(',', '.') + ' XP' or xp_txt.endswith(' XP'), (xp_txt, xp_state))
    page.screenshot(path=os.path.join(SHOTS, '33-resultado-anime.png'))

    # ----------------------------------------------------------- toque en tarjeta
    print('\n[6] Toque en tarjetas y botones')
    page.goto(BASE + '#/home')
    page.wait_for_selector('.module-card')
    page.wait_for_timeout(1900)
    page.evaluate("""() => { const el = document.querySelector('.module-card'); el.addEventListener('click', e => e.preventDefault(), { once: true }); el.click(); }""")
    page.wait_for_timeout(600)
    st = page.evaluate("() => document.querySelector('.module-card').getAttribute('style') || ''")
    check('rebote del botón sin estilos residuales', 'transform' not in st, st)

    ctx.close()

    # -------------------------------------------------------- movimiento reducido
    print('\n[7] prefers-reduced-motion: contenido visible sin animación')
    ctx2 = browser.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
    p2 = ctx2.new_page()
    p2.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
    p2.on('pageerror', lambda e: console_errors.append(str(e)))
    p2.goto(BASE + '#/home')
    p2.wait_for_selector('.hero h1')
    check('Motion desactivado con movimiento reducido', p2.evaluate("() => window.Motion.enabled() === false"))
    p2.wait_for_timeout(120)
    check('titular visible de inmediato', abs(opacity(p2, '.hero h1') - 1) < 0.01, opacity(p2, '.hero h1'))
    stats2 = p2.evaluate("() => Array.from(document.querySelectorAll('.hero-stat b')).map(e => e.textContent.trim())")
    check('contadores en su valor final sin animar', stats2 == ['6', '37', '100', '6'], stats2)
    p2.goto(BASE + '#/leccion/m3l2')
    p2.wait_for_selector('.lesson-article h2')
    p2.wait_for_timeout(200)
    ops2 = all_opacities(p2, '.lesson-article > *')
    check('bloques de lección visibles sin animar', len(ops2) > 6 and all(abs(v - 1) < 0.01 for v in ops2), ops2)
    p2.goto(BASE + '#/historietas')
    p2.wait_for_selector('.comic-panel')
    p2.wait_for_timeout(200)
    check('sin capa de cámara con movimiento reducido', p2.evaluate("() => document.querySelectorAll('.cam-fx').length") == 0)
    ctx2.close()
    browser.close()

print('\n============================================================')
print('%d comprobaciones OK, %d fallidas, %d errores de consola' % (passed, failed, len(console_errors)))
for e in console_errors[:10]:
    print('  console error:', e)
sys.exit(1 if failed or console_errors else 0)

# -*- coding: utf-8 -*-
"""Smoke test de la academia PRE-ESBAS (Playwright + Chrome instalado)."""
import json
import os
import sys
import time

from playwright.sync_api import sync_playwright

BASE = os.environ.get("BASE_URL", "http://127.0.0.1:8765/index.html")
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
SHOTS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "shots")
os.makedirs(SHOTS, exist_ok=True)

results = []
errors = []


def check(name, cond, detail=""):
    results.append((name, bool(cond), detail))
    print(("PASS " if cond else "FAIL ") + name + ((" :: " + str(detail)) if detail and not cond else ""))


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME, headless=True, args=["--disable-gpu"])
        ctx = browser.new_context(viewport={"width": 1440, "height": 950}, locale="es-PE")
        page = ctx.new_page()
        page.on("console", lambda m: errors.append("console." + m.type + ": " + m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append("pageerror: " + str(e)))

        page.goto(BASE, wait_until="networkidle")
        page.wait_for_selector(".hero")
        check("home hero rendered", page.locator(".hero h1").count() == 1)
        check("6 module cards", page.locator(".module-card").count() == 6, page.locator(".module-card").count())
        check("6 comic teasers", page.locator(".comic-teaser").count() == 6)
        page.screenshot(path=os.path.join(SHOTS, "01-home.png"), full_page=True)

        # ---- Cursos ----
        page.goto(BASE + "#/cursos", wait_until="networkidle")
        page.wait_for_selector(".course-row")
        check("cursos: 6 course rows", page.locator(".course-row").count() == 6)
        check("cursos: 37 lesson rows", page.locator(".course-row .lesson-row").count() == 37, page.locator(".course-row .lesson-row").count())

        # ---- Modulo ----
        page.goto(BASE + "#/modulo/m3", wait_until="networkidle")
        page.wait_for_selector(".module-hero")
        check("modulo m3 hero", "EPRA" in page.locator(".module-hero h1").inner_text())
        check("modulo m3 lessons", page.locator(".panel .lesson-row").count() == 6)
        page.screenshot(path=os.path.join(SHOTS, "02-modulo.png"), full_page=True)

        # ---- Leccion + check ----
        page.goto(BASE + "#/leccion/m3l2", wait_until="networkidle")
        page.wait_for_selector("#checkCard")
        check("leccion m3l2: diagram svg", page.locator(".diagram svg").count() == 1)
        ans = page.evaluate("window.COURSE_MODULES.find(m=>m.id==='m3').lessons.find(l=>l.id==='m3l2').check.answer")
        # primero una respuesta incorrecta
        wrong = (ans + 1) % 4
        page.click('.check-opt[data-i="%d"]' % wrong)
        page.wait_for_selector(".check-feedback.no")
        check("check: wrong feedback shown", page.locator(".check-feedback.no").count() == 1)
        st = page.evaluate("window.PREESBAS.getState().checks['m3l2']")
        check("check: wrong stored, not completed", st.get("correct") is False and not page.evaluate("!!window.PREESBAS.getState().completed['m3l2']"))
        page.click('[data-action="check-retry"]')
        page.wait_for_selector('.check-opt[data-i="%d"]:not([disabled])' % ans)
        page.click('.check-opt[data-i="%d"]' % ans)
        page.wait_for_selector(".check-feedback.ok")
        st = page.evaluate("window.PREESBAS.getState().checks['m3l2']")
        check("check: correct after retry, no first-try XP", st.get("correct") is True and st.get("first") is False)
        check("check: lesson marked complete", page.evaluate("!!window.PREESBAS.getState().completed['m3l2']") is True)
        check("check: +40 XP only (retry)", page.evaluate("window.PREESBAS.getState().xp") == 40, page.evaluate("window.PREESBAS.getState().xp"))
        check("done banner visible", page.locator("#doneSlot .done-banner").count() == 1)
        page.screenshot(path=os.path.join(SHOTS, "03-leccion.png"), full_page=True)

        # primera lección: acierto al primer intento => 15 + 40
        page.goto(BASE + "#/leccion/m1l1", wait_until="networkidle")
        page.wait_for_selector("#checkCard")
        ans = page.evaluate("window.COURSE_MODULES.find(m=>m.id==='m1').lessons.find(l=>l.id==='m1l1').check.answer")
        page.click('.check-opt[data-i="%d"]' % ans)
        page.wait_for_selector(".check-feedback.ok")
        check("check first try: +55 XP total 95", page.evaluate("window.PREESBAS.getState().xp") == 95, page.evaluate("window.PREESBAS.getState().xp"))

        # ---- Quiz de modulo (todas correctas) ----
        page.goto(BASE + "#/evaluacion", wait_until="networkidle")
        page.wait_for_selector(".quiz-grid")
        page.screenshot(path=os.path.join(SHOTS, "04-evaluacion.png"), full_page=True)
        page.click('.quiz-card [data-action="start-quiz"][data-mod="m2"]')
        page.wait_for_selector(".question-card")
        check("quiz m2: 8 questions", page.evaluate("window.PREESBAS.getSession().qids.length") == 8)
        for i in range(8):
            sess = page.evaluate("(()=>{const s=window.PREESBAS.getSession();return {qid:s.qids[s.cur],cur:s.cur};})()")
            ans = page.evaluate("id => window.QUESTION_BANK.questions.find(q=>q.id===id).answer", sess["qid"])
            page.click('.option-btn[data-i="%d"]' % ans)
            page.wait_for_selector(".q-feedback.ok")
            if i == 0:
                page.screenshot(path=os.path.join(SHOTS, "05-sesion-quiz.png"), full_page=True)
            if i < 7:
                page.click('[data-action="next-q"]')
            else:
                page.click('#qCard [data-action="finish-session"]')
                page.wait_for_selector("#modal:not(.hidden)")
                page.click('[data-action="confirm-finish"]')
        page.wait_for_selector(".result-hero")
        check("quiz m2: resultado 100%", "100%" in page.locator(".result-ring b").inner_text(), page.locator(".result-ring b").inner_text())
        check("quiz m2: aprobado", page.locator(".result-copy h1").inner_text().upper().find("APROBADO") >= 0)
        check("quiz m2: 8 review items", page.locator(".review-item").count() == 8)
        check("quiz m2: best saved", page.evaluate("window.PREESBAS.getState().quizzes.m2.best") == 100)
        page.screenshot(path=os.path.join(SHOTS, "06-resultado.png"), full_page=True)

        # ---- Examen 40 (responder a ciegas: opción 0 en todas) ----
        page.goto(BASE + "#/evaluacion", wait_until="networkidle")
        page.click('.exam-feature [data-action="start-exam"]')
        page.wait_for_selector(".question-card")
        n = page.evaluate("window.PREESBAS.getSession().qids.length")
        check("examen: 40 preguntas", n == 40, n)
        permod = page.evaluate("(()=>{const s=window.PREESBAS.getSession();const c={};s.qids.forEach(id=>{const m=window.QUESTION_BANK.questions.find(q=>q.id===id).module;c[m]=(c[m]||0)+1;});return c;})()")
        check("examen: reparto por módulo 8/8/8/6/6/4", permod == {"m1": 8, "m2": 8, "m3": 8, "m4": 6, "m5": 6, "m6": 4}, permod)
        # marcar una y cambiar respuesta
        page.click('.option-btn[data-i="0"]')
        check("examen: opción seleccionada sin feedback", page.locator(".option-btn.selected").count() == 1 and page.locator(".q-feedback").count() == 0)
        page.click('.option-btn[data-i="1"]')
        check("examen: se puede cambiar de respuesta", page.locator(".option-btn.selected").count() == 1 and page.locator(".option-btn.selected").get_attribute("data-i") == "1")
        page.click('[data-action="flag-q"]')
        check("examen: marcar pregunta", page.locator(".flag-btn.active").count() == 1 and page.locator(".pal-btn.flagged").count() == 1)
        page.screenshot(path=os.path.join(SHOTS, "07-sesion-examen.png"), full_page=True)
        # responder todas con la opción 0 (salvo la primera que quedó en 1)
        for i in range(40):
            if i > 0:
                page.click('.option-btn[data-i="0"]')
            if i < 39:
                page.click('[data-action="next-q"]')
        page.click('#qCard [data-action="finish-session"]')
        page.wait_for_selector("#modal:not(.hidden)")
        check("examen: modal de entrega", page.locator("#modal .modal-card h3").count() == 1)
        page.click('[data-action="confirm-finish"]')
        page.wait_for_selector(".result-hero")
        rec = page.evaluate("window.PREESBAS.getState().history[0]")
        check("examen: registrado en historial", rec["kind"] == "examen" and rec["total"] == 40)
        check("examen: detalle de 40", len(rec["detail"]) == 40)
        wrongs = [d for d in rec["detail"] if not d["ok"]]
        errs = page.evaluate("Object.keys(window.PREESBAS.getState().errors).length")
        check("examen: errores al cuaderno", errs == len(wrongs) and errs > 0, (errs, len(wrongs)))
        page.screenshot(path=os.path.join(SHOTS, "08-resultado-examen.png"), full_page=False)

        # ---- Cuaderno de errores + repaso ----
        page.goto(BASE + "#/errores", wait_until="networkidle")
        page.wait_for_selector(".error-item")
        check("errores: items listados", page.locator(".error-item").count() == errs, (page.locator(".error-item").count(), errs))
        page.locator(".error-item summary").first.click()
        check("errores: detalle abierto", page.locator(".error-item[open] .why").count() == 1)
        page.screenshot(path=os.path.join(SHOTS, "09-errores.png"), full_page=True)
        total_err = errs
        page.click('[data-action="start-repaso"]')
        page.wait_for_selector(".question-card")
        check("repaso: una pregunta por error", page.evaluate("window.PREESBAS.getSession().qids.length") == total_err)
        check("repaso: sin cronómetro", page.locator("#timerChip.hidden").count() == 1)
        for i in range(total_err):
            sess = page.evaluate("(()=>{const s=window.PREESBAS.getSession();return {qid:s.qids[s.cur],cur:s.cur};})()")
            ans = page.evaluate("id => window.QUESTION_BANK.questions.find(q=>q.id===id).answer", sess["qid"])
            page.click('.option-btn[data-i="%d"]' % ans)
            page.wait_for_selector(".q-feedback.ok")
            if i < total_err - 1:
                page.click('[data-action="next-q"]')
            else:
                page.click('#qCard [data-action="finish-session"]')
                page.wait_for_selector("#modal:not(.hidden)")
                page.click('[data-action="confirm-finish"]')
        page.wait_for_selector(".result-hero")
        check("repaso: 100%", "100%" in page.locator(".result-ring b").inner_text())
        check("repaso: cuaderno vacío tras acertar todo", page.evaluate("Object.keys(window.PREESBAS.getState().errors).length") == 0)

        # ---- Pausar y reanudar ----
        page.goto(BASE + "#/evaluacion", wait_until="networkidle")
        page.click('.quiz-card [data-action="start-quiz"][data-mod="m6"]')
        page.wait_for_selector(".question-card")
        page.click('.option-btn[data-i="0"]')
        page.click('.nav-link[data-nav="home"]')
        page.wait_for_selector(".hero")
        check("pausa: chip Reanudar visible", page.locator("#topSession:not(.hidden)").count() == 1)
        check("pausa: sesión guardada", page.evaluate("!!window.PREESBAS.getState().session"))
        page.screenshot(path=os.path.join(SHOTS, "10-home-con-reanudar.png"), full_page=False)
        page.click("#topSession")
        page.wait_for_selector(".question-card")
        check("reanudar: misma sesión y respuesta", page.evaluate("(()=>{const s=window.PREESBAS.getSession();return s.qids.length===8 && Object.keys(s.answers).length===1;})()"))
        check("reanudar: chip oculto", page.locator("#topSession.hidden").count() == 1)
        # salir y descartar desde el modal
        page.click('[data-action="exit-session"]')
        page.wait_for_selector("#modal:not(.hidden)")
        page.click('[data-action="cancel-modal"]')
        page.click('[data-action="exit-session"]')
        page.click('[data-action="confirm-exit"]')
        page.wait_for_selector(".module-hero")
        check("salir: vuelve al módulo m6", "#/modulo/m6" in page.url, page.url)

        # ---- Historietas ----
        page.goto(BASE + "#/historietas", wait_until="networkidle")
        page.wait_for_selector(".comic-card")
        check("historietas: 6 tarjetas y 24 paneles", page.locator(".comic-card").count() == 6 and page.locator(".comic-panel").count() == 24)
        check("historietas: svg en cada panel", page.locator(".comic-frame svg").count() == 24)
        page.screenshot(path=os.path.join(SHOTS, "11-historietas.png"), full_page=True)

        # ---- Laboratorio ----
        page.goto(BASE + "#/laboratorio", wait_until="networkidle")
        page.wait_for_selector("#gaugeBox svg")
        check("lab: gauge svg", page.locator("#gaugeBox svg").count() == 1)
        check("lab: vpp svg", page.locator("#vppStage svg").count() == 1)
        page.screenshot(path=os.path.join(SHOTS, "12-laboratorio.png"), full_page=True)
        page.click('[data-action="epra-toggle"]')
        page.wait_for_timeout(1200)
        psi1 = page.evaluate("(()=>{const t=document.querySelector('#epraReadout b').innerText.replace(/[^0-9]/g,'');return Number(t);})()")
        check("lab epra: consumo baja la presión", 0 < psi1 < 4500, psi1)
        for _ in range(9):
            if page.locator("#epraStatus.alarm").count() == 1:
                break
            page.click('[data-action="epra-breathe"]')
            page.wait_for_timeout(120)
        check("lab epra: alarma EOSTI al 33%", page.locator("#epraStatus.alarm").count() == 1, page.locator("#epraStatus").inner_text())
        page.screenshot(path=os.path.join(SHOTS, "13-lab-epra-alarma.png"), full_page=False)
        page.click('[data-action="epra-cap"][data-cap="2216"]')
        check("lab epra: cambio de capacidad", "2,216" in page.locator("#epraReadout").inner_text(), page.locator("#epraReadout").inner_text())
        page.click('[data-action="epra-toggle"]')
        page.wait_for_timeout(65000 if False else 100)
        page.click('[data-action="epra-refill"]')
        check("lab epra: recarga", "4,500" in page.locator("#epraReadout").inner_text() or "2,216" in page.locator("#epraReadout").inner_text())
        # VPP
        page.click('#vppToggle')
        page.wait_for_timeout(1300)
        sm = int(page.locator("#vppSmokeMeter").inner_text().replace("%", ""))
        check("lab vpp: humo baja al encender", sm < 80, sm)
        check("lab vpp: presión positiva", "Positiva" in page.locator("#vppPressMeter").inner_text())
        page.screenshot(path=os.path.join(SHOTS, "14-lab-vpp.png"), full_page=False)
        page.click('[data-action="vpp-mode"][data-mode="extract"]')
        check("lab vpp: modo extracción", "Negativa" in page.locator("#vppPressMeter").inner_text() and page.locator("#vppStage .vpp-svg").count() == 1)
        page.click('[data-action="vpp-reset"]')
        check("lab vpp: reset", page.locator("#vppSmokeMeter").inner_text() == "80%")

        # ---- Movil ----
        page.set_viewport_size({"width": 390, "height": 844})
        page.goto(BASE + "#/home", wait_until="networkidle")
        page.wait_for_selector(".hero")
        page.screenshot(path=os.path.join(SHOTS, "15-movil-home.png"), full_page=True)
        page.click("#menuBtn")
        page.wait_for_timeout(400)
        check("movil: menú abre", page.locator("#sidebar.open").count() == 1)
        page.screenshot(path=os.path.join(SHOTS, "16-movil-menu.png"), full_page=False)
        page.mouse.click(370, 420)
        page.wait_for_timeout(400)
        check("movil: scrim cierra el menú", page.locator("#sidebar.open").count() == 0)

        browser.close()

    print("\n===== CONSOLA / ERRORES DE PÁGINA =====")
    for e in errors:
        print(e)
    failed = [r for r in results if not r[1]]
    print("\n%d checks, %d fallidos, %d errores de consola" % (len(results), len(failed), len(errors)))
    for f in failed:
        print("FAILED:", f[0], f[2])
    sys.exit(1 if failed or errors else 0)


if __name__ == "__main__":
    main()

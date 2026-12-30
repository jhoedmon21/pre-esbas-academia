"""Verifica la URL publica de Vercel con Chrome real (Playwright)."""
import sys, time
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "https://pre-esbas-academia.vercel.app/"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

checks = []
def ok(name, cond, extra=""):
    checks.append((name, bool(cond), extra))
    print(("OK  " if cond else "FAIL") + " " + name + ((" :: " + str(extra)) if extra else ""))

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, headless=True)
    ctx = b.new_context(viewport={"width": 1280, "height": 900})
    page = ctx.new_page()
    errors, failed = [], []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("requestfailed", lambda r: failed.append(r.url))

    page.goto(URL, wait_until="load")
    page.wait_for_selector("#view .hero-title, #view h1", state="attached", timeout=15000)
    page.wait_for_timeout(1800)

    title = page.title()
    ok("title", "PRE-ESBAS" in title, title)
    ok("anime global (v4)", page.evaluate("typeof window.anime === 'object' && typeof window.anime.animate === 'function'"))
    ok("Motion enabled", page.evaluate("!!(window.Motion && window.Motion.enabled)"))
    ok("modules 6", page.evaluate("(window.COURSE_MODULES||[]).length") == 6)
    ok("questions 100", page.evaluate("((window.QUESTION_BANK||{}).questions||[]).length") == 100)
    ok("comics 6", page.evaluate("(window.COMICS||[]).length") == 6)
    ok("trivia decks 7", page.evaluate("(window.TRIVIA_DATA && window.PREESBAS) ? window.PREESBAS.getTriviaDecks().length : 0") == 7)
    ok("no console errors (home)", not errors, errors[:3])
    ok("no failed requests (home)", not failed, failed[:3])

    # Cursos
    page.goto(URL + "#/cursos", wait_until="load")
    page.wait_for_selector(".course-row", state="attached", timeout=15000)
    ok("cursos: 6 course rows", page.locator(".course-row").count() == 6, page.locator(".course-row").count())

    # Leccion (modulo 1, leccion 1)
    mod = page.evaluate("(() => { const m = window.COURSE_MODULES[0]; return {id:m.id, lesson:m.lessons[0].id, n:m.lessons.length}; })()")
    page.goto(URL + "#/leccion/" + mod["lesson"], wait_until="load")
    page.wait_for_selector(".lesson-article", state="attached", timeout=15000)
    page.wait_for_timeout(600)
    blocks = page.locator(".lesson-article > *").count()
    ok("leccion render", blocks >= 3, blocks)

    # Historietas + camara
    page.goto(URL + "#/historietas", wait_until="load")
    page.wait_for_selector(".comic-panel", state="attached", timeout=15000)
    page.wait_for_timeout(900)
    panels = page.locator(".comic-panel").count()
    fx = page.locator(".cam-fx").count()
    ok("historietas: 24 panels", panels == 24, panels)
    ok("camara 35mm activa: 24 .cam-fx", fx == 24, fx)
    page.locator("#camToggleBtn").click()
    page.wait_for_timeout(300)
    off = page.locator(".cam-fx").count()
    pressed = page.locator("#camToggleBtn").get_attribute("aria-pressed")
    page.locator("#camToggleBtn").click()
    page.wait_for_timeout(300)
    on = page.locator(".cam-fx").count()
    ok("toggle camara off/on", off == 0 and on == 24 and pressed == "false", f"off={off} on={on} pressed={pressed}")

    # Evaluacion: iniciar examen y responder 1
    page.goto(URL + "#/evaluacion", wait_until="load")
    page.wait_for_selector("[data-action='start-final'], [data-action='start-exam'], .eval-card, .exam-card", state="attached", timeout=15000)
    ok("evaluacion vista", page.locator("#view").inner_text().strip() != "")

    # Trivias: lobby + partida
    page.goto(URL + "#/trivias", wait_until="load")
    page.wait_for_selector(".trivia-deck", state="attached", timeout=15000)
    ok("trivias: lobby 6 decks", page.locator(".trivia-deck").count() == 6)
    page.click(".trivia-feature [data-action='start-trivia']")
    page.wait_for_selector("#triviaHudWrap #triviaHud", timeout=8000)
    ok("trivias: HUD renderizado", page.locator("#triviaHud").count() == 1)
    ok("trivias: 3 corazones", page.locator("#trHearts .th-heart").count() == 3)
    ok("trivias: timer 15 s", page.locator("#trTimerText").text_content().strip() == "15")

    # PDF en vivo
    r = ctx.request.get(URL + "assets/pdf/Banco_Preguntas_Aspirantes_CGBVP.pdf")
    body = r.body()
    ok("PDF live 200 + %PDF", r.status == 200 and body[:5] == b"%PDF-", f"{r.status} {len(body)} bytes")

    ok("no console errors (total)", not errors, errors[:5])
    ok("no failed requests (total)", not failed, failed[:5])

    page.goto(URL, wait_until="load")
    page.wait_for_timeout(2200)
    page.screenshot(path="D:/curso/tools/shots/40-live-portada.png")
    page.goto(URL + "#/historietas", wait_until="load")
    page.wait_for_timeout(1600)
    page.screenshot(path="D:/curso/tools/shots/41-live-historietas.png")
    b.close()

bad = [c for c in checks if not c[1]]
print(f"\nRESULT: {len(checks)-len(bad)}/{len(checks)} OK")
sys.exit(1 if bad else 0)

"""
PRE-ESBAS · trivia_test.py
Valida el modo Trivias relámpago: lobby, partida, puntuación, vidas,
racha, comodín 50/50, timeout, historial, persistencia y responsive.

Requiere: python -m http.server 8765 --bind 127.0.0.1
El Chrome instalado se detecta en C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe
"""
import sys
from playwright.sync_api import sync_playwright

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
BASE = "http://127.0.0.1:8765/index.html"

ERR = 0


def ok(name, cond, detail=None):
    global ERR
    if cond:
        print(f"  OK   {name}")
        return True
    else:
        print(f"  FAIL {name}{(' -> ' + str(detail)) if detail is not None else ''}")
        ERR += 1
        return False


def clean(page):
    page.goto(BASE + "#/home", wait_until="load")
    page.evaluate("localStorage.clear(); window.PREESBAS && window.PREESBAS.reset()")
    page.goto(BASE + "#/trivias", wait_until="load")
    page.wait_for_timeout(600)


def run():
    global ERR
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME, headless=True)
        ctx = b.new_context(viewport={"width": 1280, "height": 900})
        page = ctx.new_page()
        console_err = []
        page.on("console", lambda m: console_err.append(m.text[:300]) if m.type in ("error", "warning") else None)
        page.on("pageerror", lambda e: console_err.append(str(e)[:400]))

        clean(page)

        print("[1] Lobby: estructura y tarjetas")
        ok("titulo de trivias visible", page.locator(".page-head h1").count() == 1)
        ok("6 tarjetas de modulo", page.locator(".trivia-deck").count() == 6)
        ok("reto relampago visible", page.locator(".trivia-feature").count() == 1)
        ok("4 reglas visibles", page.locator(".trivia-rule").count() == 4)
        ok("historial vacio muestra empty-state", page.locator(".empty-state").count() == 1 and "ninguna trivia" in page.locator(".empty-state").text_content())
        ok("contador de trivias en sidebar", page.locator("#navTriviaCount").text_content() == "0/7")

        print("\n[2] Iniciar reto relampago")
        page.click(".trivia-feature [data-action='start-trivia']")
        page.wait_for_selector("#triviaHudWrap #triviaHud", timeout=8000)
        ok("HUD renderizado", page.locator("#triviaHud").count() == 1)
        ok("3 corazones iniciales", page.locator("#trHearts .th-heart").count() == 3)
        ok("timer empieza en 15", page.locator("#trTimerText").text_content().strip() == "15")
        ok("tarjeta de pregunta visible", page.locator("#triviaCard .trivia-card").count() == 1)
        ok("progreso dice 1 de 12", "1 de 12" in page.locator("#trProgText").text_content())

        print("\n[3] Responder una pregunta correctamente")
        ans = page.evaluate("""() => {
          const t = window.PREESBAS.getTrivia();
          return t.qs[t.cur].answer;
        }""")
        pre_score = int(page.locator("#trScore").text_content().replace(",", ""))
        page.locator("#triviaCard .option-btn").nth(ans).click()
        page.wait_for_selector("#triviaCard .q-feedback", timeout=5000)
        ok("feedback visible", page.locator("#triviaCard .q-feedback").count() == 1)
        post_score = int(page.locator("#trScore").text_content().replace(",", ""))
        ok("puntaje subio", post_score > pre_score, f"{pre_score} -> {post_score}")
        ok("feedback es ok", "ok" in (page.get_attribute("#triviaCard .q-feedback", "class") or ""))

        print("\n[4] Avanzar y usar el comodin 50/50")
        page.click("#trNextBtn")
        page.wait_for_timeout(600)
        q = page.evaluate("""() => {
          const t = window.PREESBAS.getTrivia();
          return {type: t.qs[t.cur].type, options: t.qs[t.cur].options.length};
        }""")
        ok("tipo de pregunta es mc o vf", q["type"] in ("mc", "vf"), q["type"])
        if q["type"] == "mc" and not page.is_disabled("#trLifelineBtn"):
            before = page.locator("#triviaCard .option-btn").count()
            page.click("#trLifelineBtn")
            page.wait_for_timeout(400)
            removed = page.locator("#triviaCard .option-btn.removed").count()
            ok("comodino elimina 2 opciones", removed == 2, f"removed={removed}")
            ok("quedan 2 opciones habilitadas", page.locator("#triviaCard .option-btn:not(.removed):not([disabled])").count() == 2)
            ok("boton marcado como usado", "used" in (page.get_attribute("#trLifelineBtn", "class") or ""))
            ans2 = page.evaluate("""() => window.PREESBAS.getTrivia().qs[window.PREESBAS.getTrivia().cur].answer""")
            page.locator("#triviaCard .option-btn").nth(ans2).click()
            page.wait_for_selector("#triviaCard .q-feedback", timeout=5000)
            ok("respuesta correcta tras comodin", "ok" in (page.get_attribute("#triviaCard .q-feedback", "class") or ""))
        else:
            if q["type"] == "vf" and not page.is_disabled("#trLifelineBtn"):
                page.click("#trLifelineBtn")
            ok("lifeline no hace nada en VF o ya usado", page.locator("#triviaCard .option-btn.removed").count() == 0)

        print("\n[5] Racha: responder 2 seguidas correctamente")
        # Avanzamos a la siguiente y acertamos si es posible
        nxt = page.locator("#trNextBtn")
        if nxt.count():
            nxt.click()
            page.wait_for_timeout(600)
            ans3 = page.evaluate("""() => window.PREESBAS.getTrivia().qs[window.PREESBAS.getTrivia().cur].answer""")
            page.locator("#triviaCard .option-btn").nth(ans3).click()
            page.wait_for_selector("#triviaCard .q-feedback", timeout=5000)
            ok("tercera respuesta correcta", "ok" in (page.get_attribute("#triviaCard .q-feedback", "class") or ""))
            ok("multiplicador mayor a x1", page.locator("#trStreakMult").text_content().strip() != "x1")

        print("\n[6] Fallo: pierde vida y racha")
        nxt = page.locator("#trNextBtn")
        if nxt.count():
            nxt.click()
            page.wait_for_timeout(600)
            ans4 = page.evaluate("""() => window.PREESBAS.getTrivia().qs[window.PREESBAS.getTrivia().cur].answer""")
            opts = page.locator("#triviaCard .option-btn").count()
            wrong = (ans4 + 1) % opts
            page.locator("#triviaCard .option-btn").nth(wrong).click()
            page.wait_for_selector("#triviaCard .q-feedback", timeout=5000)
            ok("feedback de error visible", "no" in (page.get_attribute("#triviaCard .q-feedback", "class") or ""))
            ok("quedan 2 corazones", page.locator("#trHearts .th-heart").count() - page.locator("#trHearts .th-heart.lost").count() == 2)
            ok("racha vuelve a x1", page.locator("#trStreakMult").text_content().strip() == "x1")

        print("\n[7] Salir con Escape/confirmar")
        page.keyboard.press("Escape")
        page.wait_for_selector("#modal", timeout=5000)
        ok("modal de salir visible", page.locator("#modal").count() == 1)
        page.click("[data-action='confirm-trivia-exit']")
        page.wait_for_url("**#/trivias", timeout=5000)
        ok("regresa al lobby", page.evaluate("location.hash") == "#/trivias")

        print("\n[8] Partida completa: responder todas bien (simulado) o perder vidas")
        clean(page)
        page.click(".trivia-deck:first-child [data-action='start-trivia']")
        page.wait_for_selector("#triviaCard .trivia-card", timeout=8000)
        rounds = 0
        while page.locator("#trNextBtn").count() == 0 and rounds < 10:
            page.wait_for_timeout(300)
            rounds += 1
        # Jugar intentando acertar lo maximo posible
        for _ in range(12):
            if page.locator("#triviaCard .option-btn").count() == 0:
                break
            if page.locator("#triviaCard .q-feedback").count() == 0:
                try:
                    ans_cur = page.evaluate("""() => {
                      const t = window.PREESBAS.getTrivia();
                      return t ? t.qs[t.cur].answer : -1;
                    }""")
                    if ans_cur is None or ans_cur < 0:
                        break
                    page.locator("#triviaCard .option-btn").nth(ans_cur).click()
                except Exception:
                    break
            nb = page.locator("#trNextBtn")
            if nb.count():
                nb.click()
            page.wait_for_timeout(350)
            if page.locator(".trivia-result").count():
                break
        ok("pantalla de resultado visible", page.locator(".trivia-result").count() == 1)
        ok("resultado tiene rango", page.locator(".trivia-rank").count() == 1)
        ok("revision de ronda presente", page.locator(".review-list").count() == 1)

        print("\n[9] Persistencia del historial y del record")
        page.goto(BASE + "#/trivias", wait_until="load")
        page.wait_for_timeout(600)
        ok("historial ya no esta vacio", page.locator(".history-table tbody tr").count() >= 1)
        ok("contador de trivias subio", page.locator("#navTriviaCount").text_content() != "0/7")

        print("\n[10] Responsive movil")
        page.set_viewport_size({"width": 390, "height": 844})
        page.goto(BASE + "#/trivias", wait_until="load")
        page.wait_for_timeout(500)
        ok("sin overflow horizontal", page.evaluate("document.documentElement.scrollWidth") <= 390)
        page.click(".trivia-deck:first-child [data-action='start-trivia']")
        page.wait_for_selector("#triviaCard .trivia-card", timeout=8000)
        ok("HUD visible en movil", page.locator("#triviaHud").count() == 1)
        sw = page.evaluate("document.documentElement.scrollWidth")
        ok("sin overflow en partida movil", sw <= 390, f"sw={sw}")

        print("\n[11] prefers-reduced-motion")
        page.set_viewport_size({"width": 1280, "height": 900})
        ctx2 = b.new_context(viewport={"width": 1280, "height": 900}, reduced_motion="reduce")
        p2 = ctx2.new_page()
        p2.goto(BASE + "#/trivias", wait_until="load")
        p2.wait_for_timeout(500)
        ok("lobby visible sin animacion", p2.locator(".trivia-deck").count() == 6)
        p2.click(".trivia-deck:first-child [data-action='start-trivia']")
        p2.wait_for_selector("#triviaCard .trivia-card", timeout=8000)
        ok("tarjeta visible inmediatamente", p2.locator("#triviaCard .trivia-card").count() == 1)
        ctx2.close()

        print("\n[12] Sin errores de consola")
        ok("cero errores de consola", len(console_err) == 0, console_err[:5])

        b.close()

    print(f"\n===== RESULTADO =====\n{ERR} fallo(s)")
    return 1 if ERR else 0


if __name__ == "__main__":
    sys.exit(run())

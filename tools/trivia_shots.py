"""Capturas rápidas de la vista de trivias (lobby, partida, resultado)."""
import sys
from playwright.sync_api import sync_playwright

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
BASE = "http://127.0.0.1:8765/index.html"


def main():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME, headless=True)
        ctx = b.new_context(viewport={"width": 1280, "height": 900})
        page = ctx.new_page()
        logs = []
        page.on("console", lambda m: logs.append((m.type, m.text[:300])) if m.type in ("error", "warning") else None)
        page.on("pageerror", lambda e: logs.append(("pageerror", str(e)[:400])))
        page.goto(BASE + "#/trivias", wait_until="load")
        page.evaluate("localStorage.clear(); window.PREESBAS && window.PREESBAS.reset()")
        page.goto(BASE + "#/home", wait_until="load"); page.wait_for_timeout(1200)
        page.goto(BASE + "#/trivias", wait_until="load"); page.wait_for_timeout(2600)
        page.screenshot(path="tools/shots/50-trivias-lobby.png", full_page=True)
        print("lobby decks:", page.locator(".trivia-deck").count(), "rules:", page.locator(".trivia-rule").count(),
              "stats:", page.locator(".stat-card").count(), "band btn:", page.locator(".trivia-band .btn").count())
        print("sw/iw:", page.evaluate("[document.documentElement.scrollWidth, window.innerWidth]"))
        # partida
        page.click(".trivia-feature [data-action='start-trivia']")
        page.wait_for_selector("#triviaCard .trivia-card", timeout=8000)
        page.wait_for_timeout(1500)
        page.screenshot(path="tools/shots/51-trivias-partida.png", full_page=False)
        print("card type:", page.get_attribute("#triviaCard .trivia-card", "data-type"),
              "options:", page.locator("#triviaCard .option-btn").count(),
              "hearts:", page.locator("#trHearts .th-heart").count(),
              "hud:", page.locator("#triviaHud").count())
        # responder correctamente a la primera
        ans = page.evaluate("""() => {
            const t = window.PREESBAS && window.PREESBAS.getTrivia ? window.PREESBAS.getTrivia() : null;
            return t ? t.qs[t.cur].answer : null;
        }""")
        print("answer idx:", ans)
        if ans is not None:
            page.locator("#triviaCard .option-btn").nth(ans).click()
            page.wait_for_timeout(500)
            page.screenshot(path="tools/shots/52-trivias-feedback.png", full_page=False)
            print("feedback:", page.locator("#triviaCard .q-feedback").count(), "class:", page.get_attribute("#triviaCard .q-feedback", "class") if page.locator("#triviaCard .q-feedback").count() else None)
        print("logs:", logs[:10])
        b.close()


if __name__ == "__main__":
    main()

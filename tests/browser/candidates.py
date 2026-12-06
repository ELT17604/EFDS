"""Exercise Web reference pages and write screenshots to EFDS_EVIDENCE_DIR."""
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(os.environ.get("EFDS_EVIDENCE_DIR", "test-results/candidates"))


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def linen(page):
    text = page.locator("#text")
    text.fill("Hello world\n猫")
    for field, value in {"chars": 13, "words": 3, "lines": 2, "bytes": 15, "nonspace": 11}.items():
        expect(page.locator("#" + field)).to_have_text(str(value))
    page.locator("#preferences-open").click()
    page.keyboard.press("Escape")
    expect(page.locator("#preferences-open")).to_be_focused()
    page.locator("#clear").click()
    expect(text).to_be_focused()
    expect(page.locator("#copy")).to_be_disabled()


def harbor(page):
    page.locator('[data-page="inventory"]').click()
    page.locator(".skip").focus()
    page.keyboard.press("Enter")
    expect(page.locator("#inventory")).to_be_visible()
    expect(page.locator("#main")).to_be_focused()
    page.locator("#filter").select_option("low")
    expect(page.locator("#rows tr")).to_have_count(2)
    page.locator("[data-sort=quantity]").click()
    expect(page.locator("th[aria-sort=ascending] button")).to_have_attribute("data-sort", "quantity")
    page.locator("#add").click()
    page.locator("#form [type=submit]").click()
    name = page.locator("#form [name=name]")
    expect(name).to_have_attribute("aria-invalid", "true")
    name.fill("LongItem" * 10)
    page.locator("#form [name=minimum]").fill("1")
    page.locator("#form [type=submit]").click()
    page.locator("#search").fill("LongItem")
    edit = page.locator("#rows button")
    edit.click()
    page.locator("#form [type=submit]").click()
    expect(edit).to_be_focused()
    page.reload()
    page.locator("#search").fill("LongItem")
    expect(edit).to_have_count(1)
    page.locator('[data-page="overview"]').click()
    expect(page.locator("#total-items")).to_have_text("5")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.locator('[data-page="settings"]').click()
    expect(page.locator("#theme-choice")).to_be_visible()


def gallery(page):
    for palette in ("warm-charcoal", "cool-slate", "soft-obsidian", "graphite"):
        page.locator("#palette").select_option(palette)
        expect(page.locator("#palette-css")).to_have_attribute("href", f"../../generated/web/{palette}.css")
    page.locator("#run").click()
    expect(page.locator("#run-status")).to_contain_text("(1)")
    page.locator("#details-toggle").click()
    expect(page.locator("#details")).to_be_visible()
    page.locator("#open-dialog").click()
    page.locator('[value="confirm"]').click()
    expect(page.locator("#open-dialog")).to_be_focused()
    expect(page.locator("#toast")).to_be_visible()
    page.locator("#reset").click()
    expect(page.locator("#toast")).to_be_hidden()
    expect(page.locator("#details")).to_be_hidden()
    page.locator("#sample-form [type=submit]").click()
    expect(page.locator("#sample-name")).to_be_focused()
    page.locator("#sample-name").fill("sample")
    page.locator("#sample-form [type=submit]").click()
    expect(page.locator("#form-status")).to_contain_text("(1)")


def run():
    OUT.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(ROOT)))
    Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(channel=os.getenv("EFDS_BROWSER_CHANNEL"))
            print("Chromium engine", browser.version, flush=True)
            for project, check in (("linen-text", linen), ("harbor-inventory", harbor), ("gallery", gallery)):
                for locale in ("zh-CN", "en", "ja", "sv"):
                    for theme, width in (("light", 1280), ("dark", 375)):
                        page = browser.new_page(locale=locale, color_scheme=theme, viewport={"width": width, "height": 850})
                        errors = []
                        page.on("pageerror", lambda error: errors.append(str(error)))
                        page.goto(f"http://127.0.0.1:{server.server_port}/example/{project}/")
                        html = page.locator("html")
                        expect(html).to_have_attribute("lang", locale)
                        expect(html).to_have_attribute("data-theme", theme)
                        page.screenshot(path=OUT / f"{project}-{locale}-{theme}.png", full_page=True)
                        check(page)
                        assert not errors, errors
                        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                        page.close()
                        print("PASS", project, locale, theme, width, flush=True)
            browser.close()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    run()

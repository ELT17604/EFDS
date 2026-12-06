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


def toolbar(page, project):
    language = page.locator("#topbar-language" if project == "linen-text" else "#language")
    theme = page.locator("#topbar-theme")
    page.keyboard.press("Escape")
    language.select_option("sv")
    expect(page.locator("html")).to_have_attribute("lang", "sv")
    theme.focus()
    page.keyboard.press("Enter")
    expect(page.locator("html")).to_have_attribute("data-theme", "light")
    page.keyboard.press("Space")
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    page.reload()
    expect(language).to_have_value("sv")
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    theme.click()
    language.select_option("system")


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
                    for theme in ("light", "dark"):
                        for width in (375, 768, 1280, 1920):
                            page = browser.new_page(locale=locale, color_scheme=theme, viewport={"width": width, "height": 850})
                            errors = []
                            page.on("pageerror", lambda error: errors.append(str(error)))
                            page.goto(f"http://127.0.0.1:{server.server_port}/example/{project}/")
                            html = page.locator("html")
                            expect(html).to_have_attribute("lang", locale)
                            expect(html).to_have_attribute("data-theme", theme)
                            expected_canvas = "#1d2521" if theme == "dark" else "#f5f5ef"
                            assert html.evaluate("e => getComputedStyle(e).getPropertyValue('--canvas').trim()") == expected_canvas
                            prefix = f"{project}-{locale}-{theme}-{width}"

                            def capture(view):
                                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (prefix, view)
                                page.screenshot(path=OUT / f"{prefix}-{view}.png", full_page=True)

                            capture("home")
                            if project == "harbor-inventory":
                                for route in ("inventory", "settings"):
                                    page.locator(f'[data-page="{route}"]').click()
                                    if route == "inventory":
                                        if width <= 600:
                                            assert page.locator(".table-wrap").evaluate("e => e.scrollWidth <= e.clientWidth")
                                            assert page.locator("#rows button").first.bounding_box()["x"] + page.locator("#rows button").first.bounding_box()["width"] <= width
                                        capture(route)
                                        page.locator("#add").click()
                                        capture("editor")
                                        page.keyboard.press("Escape")
                                    else:
                                        capture(route)
                            elif project == "linen-text":
                                page.locator("#preferences-open").click()
                                capture("preferences")
                                page.keyboard.press("Escape")
                            else:
                                bounds = [page.locator(".alignment ." + size).bounding_box() for size in ("two", "three")]
                                assert bounds[0]["x"] == bounds[1]["x"] and bounds[0]["width"] == bounds[1]["width"]
                                page.locator("#open-dialog").click()
                                capture("dialog")
                                page.keyboard.press("Escape")

                            other = "dark" if theme == "light" else "light"
                            page.emulate_media(color_scheme=other, reduced_motion="reduce", forced_colors="active")
                            expect(html).to_have_attribute("data-theme", other)
                            button = page.get_by_role("button").first
                            if button.is_visible():
                                button.focus()
                                assert button.evaluate("e => parseFloat(getComputedStyle(e).transitionDuration) <= 0.001")
                                assert button.evaluate("e => getComputedStyle(e).outlineStyle !== 'none'")
                            page.emulate_media(color_scheme=theme, forced_colors="none")
                            if width in (375, 1280):
                                check(page)
                                if project != "harbor-inventory":
                                    toolbar(page, project)
                            assert not errors, errors
                            page.close()
                            print("PASS", prefix, flush=True)
            browser.close()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    run()

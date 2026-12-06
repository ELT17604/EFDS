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
    expect(page.locator("#copy")).to_be_disabled()
    text.fill("Hello world\n猫")
    for field, value in {"chars": 13, "words": 3, "lines": 2, "bytes": 15, "nonspace": 11}.items():
        expect(page.locator("#" + field)).to_have_text(str(value))
    page.locator("#copy").click()
    expect(page.locator("#message")).not_to_be_empty()
    assert page.evaluate("navigator.clipboard.readText()").replace("\r\n", "\n") == text.input_value()
    preferences = page.locator("#preferences-open")
    preferences.click()
    expect(page.locator("#settings h1")).to_be_focused()
    page.locator('#settings a[href="#workspace"]').click()
    expect(page.locator("#workspace h1")).to_be_focused()
    expect(text).to_have_value("Hello world\n猫")
    page.locator("#clear").click()
    expect(text).to_be_focused()
    expect(page.locator("#copy")).to_be_disabled()


def harbor(page):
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
    page.locator('[data-page="overview"]:visible').click()
    expect(page.locator("#total-items")).to_have_text("5")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


def gallery(page):
    page.locator("#copy").click()
    expect(page.locator("#toast")).to_be_visible()
    assert page.evaluate("navigator.clipboard.readText()") == "1.0.2-fix1"
    page.locator("#run").click()
    expect(page.locator("#run-status")).to_contain_text("(1)")
    page.locator("#details-link").click()
    expect(page.locator("#details h1")).to_be_focused()
    page.locator('#details a[href="#components"]').click()
    expect(page.locator("#components h1")).to_be_focused()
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


def settings(page, project, locale, system_theme):
    toolbar_language = page.locator("#topbar-language")
    html = page.locator("html")
    if project == "gallery":
        toolbar_language.select_option("sv")
        theme = page.locator("#topbar-theme")
        theme.focus()
        page.keyboard.press("Enter")
        page.keyboard.press("Space")
        expect(html).to_have_attribute("data-theme", "dark")
        page.reload()
        expect(html).to_have_attribute("lang", "sv")
        expect(html).to_have_attribute("data-theme", "dark")
        return

    if project == "harbor-inventory":
        page.locator('[data-page="settings"]').click()
        heading = page.locator("#settings h1")
        expect(heading).to_be_focused()
        expect(page.locator(".about-signature")).to_be_visible()
    else:
        page.locator("#preferences-open").click()
        expect(page.locator("#settings h1")).to_be_focused()

    language = page.locator("#language-choice")
    language.select_option("ja")
    expect(html).to_have_attribute("lang", "ja")
    if project == "linen-text":
        expect(toolbar_language).to_have_value("ja")
        toolbar_language.select_option("sv")
        expect(language).to_have_value("sv")
    page.locator('[data-theme-choice="dark"]').click()
    expect(html).to_have_attribute("data-theme", "dark")
    page.reload()
    expect(html).to_have_attribute("data-theme", "dark")
    if project == "linen-text":
        expect(toolbar_language).to_have_value("sv")
        expect(page.locator("#settings h1")).to_be_visible()
    else:
        expect(heading).to_be_visible()
        assert heading.bounding_box()["y"] >= page.locator(".topbar").bounding_box()["height"]
        expect(language).to_have_value("ja")
    expect(page.locator('[data-theme-choice="dark"]')).to_have_attribute("aria-pressed", "true")
    page.locator('[data-theme-choice="system"]').click()
    expect(html).to_have_attribute("data-theme", system_theme)
    language.select_option("system")
    expect(html).to_have_attribute("lang", locale)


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

                            icon = page.locator('link[rel="icon"][type="image/svg+xml"]')
                            expect(icon).to_have_count(1)
                            assert icon.evaluate("""async link => {
                                const image = new Image();
                                image.src = link.href;
                                await image.decode();
                                return image.naturalWidth > 0;
                            }""")
                            if project == "harbor-inventory":
                                capture("overview")
                                page.locator('#overview a.button-primary[href="#inventory"]').click()
                                heading = page.locator("#inventory h1")
                                expect(heading).to_be_focused()
                                expect(page.locator('[data-page="inventory"]')).to_have_attribute("aria-current", "page")
                                page.go_back()
                                expect(page.locator("#overview h1")).to_be_visible()
                                page.go_forward()
                                expect(heading).to_be_visible()
                                capture("inventory")
                            else:
                                expect(page.locator(".reference-nav")).to_have_count(0)
                                capture("workspace" if project == "linen-text" else "components")
                                if project == "gallery":
                                    page.locator("#details-link").click()
                                    expect(page.locator("#details h1")).to_be_focused()
                                    capture("details")
                                    page.go_back()
                                    expect(page.locator("#components h1")).to_be_visible()
                            if project == "harbor-inventory":
                                if width <= 600:
                                    assert page.locator(".table-wrap").evaluate("e => e.scrollWidth <= e.clientWidth")
                                    right = page.locator("#rows button").first.bounding_box()
                                    assert right["x"] + right["width"] <= width
                                page.locator("#add").click()
                                capture("editor")
                                page.keyboard.press("Escape")
                            elif project == "gallery":
                                bounds = [page.locator(".alignment ." + size).bounding_box() for size in ("two", "three")]
                                assert bounds[0]["x"] == bounds[1]["x"] and bounds[0]["width"] == bounds[1]["width"]
                                page.locator("#open-dialog").click()
                                capture("dialog")
                                page.keyboard.press("Escape")
                            other = "dark" if theme == "light" else "light"
                            page.emulate_media(color_scheme=other, reduced_motion="reduce", forced_colors="active")
                            expect(html).to_have_attribute("data-theme", other)
                            if project != "harbor-inventory":
                                icon = page.locator("#topbar-theme")
                                expect(icon).to_have_attribute("data-theme-icon", other)
                                expect(icon.locator("svg circle")).to_have_count(1 if other == "light" else 0)
                            if project == "harbor-inventory":
                                page.locator('[data-page="overview"]').focus()
                                page.keyboard.press("Tab")
                                button = page.locator('[data-page="inventory"]')
                            else:
                                page.locator("#topbar-language").focus()
                                page.keyboard.press("Tab")
                                button = page.locator("#topbar-theme")
                            expect(button).to_be_focused()
                            assert button.evaluate("e => parseFloat(getComputedStyle(e).transitionDuration) <= 0.001")
                            assert button.evaluate("e => getComputedStyle(e).outlineStyle !== 'none'")
                            page.emulate_media(color_scheme=theme, forced_colors="none")
                            if width in (375, 1280):
                                page.context.grant_permissions(["clipboard-read", "clipboard-write"])
                                check(page)
                            settings(page, project, locale, theme)
                            capture("toolbar-dark" if project == "gallery" else "settings")
                            assert not errors, errors
                            page.close()
                            print("PASS", prefix, flush=True)
            browser.close()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    run()

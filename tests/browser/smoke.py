#!/usr/bin/env python3
"""Exercise all Morrow routes against a locally served copy of EFDS."""
import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

URL = os.environ.get("EFDS_TEST_URL", "http://127.0.0.1:4173") + "/example/morrow-studio/"
OUT = Path("test-results")
OUT.mkdir(exist_ok=True)
VIEWS = ("overview", "projects", "activity", "settings")


def navigation(page, view):
    return page.locator(f"[data-view='{view}']:visible")


def check_pages(page, locale, theme):
    for width in (320, 375, 600, 601, 768, 820, 821, 1024, 1440, 1920):
        page.set_viewport_size({"width": width, "height": 900})
        for view in VIEWS:
            button = navigation(page, view)
            button.click()
            expect(button).to_have_attribute("aria-current", "page")
            assert button.get_attribute("aria-label")
            expect(page.locator("h1")).to_be_visible()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (locale, theme, width, view)
            if width in (375, 1440):
                page.screenshot(path=OUT/f"morrow-{locale}-{theme}-{width}-{view}.png", full_page=True)


def check_interactions(page, language, system_theme):
    page.set_viewport_size({"width": 1440, "height": 900})
    toggle = page.locator("#sidebar-toggle")
    expect(toggle).to_have_attribute("aria-expanded", "true")
    toggle.focus()
    page.keyboard.press("Enter")
    expect(toggle).to_have_attribute("aria-expanded", "false")
    expect(page.locator(".sidebar .brand-copy")).to_be_hidden()
    navigation(page, "settings").click()
    toggle.click()
    expect(page.locator(".sidebar .brand-copy")).to_be_visible()
    expect(page.get_by_text("EFDS 1.0.2-fix1", exact=True)).to_be_visible()

    navigation(page, "overview").click()
    page.locator('[data-action="view-projects"]').click()
    expect(page.locator("h1")).to_be_focused()
    assert page.locator("h1").bounding_box()["y"] >= page.locator(".topbar").bounding_box()["height"]
    navigation(page, "overview").click()
    page.locator('[data-action="view-activity"]').click()
    expect(page.locator("h1")).to_be_focused()
    navigation(page, "settings").click()

    override = "light" if system_theme == "dark" else "dark"
    page.locator(f"[data-theme-choice='{override}']").click()
    page.reload()
    expect(page.locator("html")).to_have_attribute("data-theme", override)
    navigation(page, "settings").click()
    page.locator("[data-theme-choice='system']").click()
    page.emulate_media(color_scheme=override)
    expect(page.locator("html")).to_have_attribute("data-theme", override)
    expect(page.locator("#theme-toggle")).to_have_attribute("data-theme-icon", override)
    page.emulate_media(color_scheme=system_theme)
    expect(page.locator("html")).to_have_attribute("data-theme", system_theme)
    icon = page.locator("#theme-toggle")
    expect(icon).to_have_attribute("data-theme-icon", system_theme)
    expect(icon.locator("svg circle")).to_have_count(1 if system_theme == "light" else 0)
    alternate = "en" if language != "en" else "ja"
    page.locator("#settings-language").select_option(alternate)
    page.reload()
    expect(page.locator("html")).to_have_attribute("lang", alternate)
    page.locator("#language-select").select_option("system")
    expect(page.locator("html")).to_have_attribute("lang", language)
    expect(page.locator("#settings-language")).to_have_value("system")
    navigation(page, "projects").click()
    expect(page).to_have_url(URL + "#projects")
    page.go_back()
    expect(navigation(page, "settings")).to_have_attribute("aria-current", "page")
    page.go_forward()
    expect(navigation(page, "projects")).to_have_attribute("aria-current", "page")
    page.reload()
    expect(navigation(page, "projects")).to_have_attribute("aria-current", "page")

    navigation(page, "activity").click()
    page.keyboard.press("Control+k")
    search = page.locator("#global-search")
    expect(search).to_be_focused()
    search.fill("unmatched query")
    expect(navigation(page, "projects")).to_have_attribute("aria-current", "page")
    expect(page.locator(".empty-state")).to_be_visible()
    page.keyboard.press("Escape")
    expect(page.locator("tbody tr")).to_have_count(6)
    page.locator("[data-filter=review]").click()
    expect(page.locator("tbody tr")).to_have_count(2)
    expect(page.locator("[data-filter=review]")).to_be_focused()

    trigger = page.locator("[data-action=new-project]")
    trigger.click()
    expect(page.locator("#project-name")).to_be_focused()
    page.keyboard.press("Escape")
    expect(trigger).to_be_focused()
    trigger.click()
    page.locator("#project-form button[type=submit]").click()
    expect(page.locator("#project-name:invalid")).to_be_visible()
    page.locator("#project-name").fill("EFDS smoke project")
    page.locator("#project-client").fill("Test")
    due = page.locator("#project-due")
    due.fill("2027-01-01")
    expect(due).to_have_value("2027-01-01")
    page.locator("#project-client").press("Enter")
    expect(page.locator("#project-dialog")).not_to_be_visible()
    expect(page.get_by_text("EFDS smoke project", exact=True)).to_be_visible()
    expect(page.locator(".nav-count")).to_have_text("7")
    navigation(page, "overview").click()
    expect(page.locator(".metric-value strong").nth(1)).to_have_text("07")


with sync_playwright() as p:
    browser = p.chromium.launch(channel=os.environ.get("EFDS_BROWSER_CHANNEL") or None)
    print(f"Chromium engine {browser.version}", flush=True)
    for locale, language in (("zh-CN","zh-CN"), ("en-US","en"), ("ja-JP","ja"), ("sv-SE","sv")):
        for theme in ("light", "dark"):
            ctx = browser.new_context(locale=locale, color_scheme=theme, reduced_motion="reduce")
            page = ctx.new_page()
            page.clock.set_fixed_time("2026-12-06T12:00:00Z")
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(URL)
            expect(page.locator("html")).to_have_attribute("lang", language)
            expect(page.locator("html")).to_have_attribute("data-theme", theme)
            check_pages(page, locale, theme)
            check_interactions(page, language, theme)
            assert not errors, errors
            ctx.close()
            print(f"PASS {locale}/{theme}, four views, ten widths, keyboard, preferences and project flow", flush=True)
    page = browser.new_page(locale="fr-FR")
    page.goto(URL)
    expect(page.locator("html")).to_have_attribute("lang", "en")
    browser.close()

#!/usr/bin/env python3
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
URL=os.environ.get("EFDS_TEST_URL","http://127.0.0.1:4173")
OUT=Path("test-results"); OUT.mkdir(exist_ok=True)
with sync_playwright() as p:
    browser=p.chromium.launch()
    for locale,expected in [("zh-CN","zh-CN"),("en-US","en"),("ja-JP","ja"),("sv-SE","sv")]:
        for theme in ("light","dark"):
            ctx=browser.new_context(locale=locale,color_scheme=theme,viewport={"width":1440,"height":900},reduced_motion="reduce")
            page=ctx.new_page()
            errors=[]; page.on("pageerror",lambda e:errors.append(str(e)))
            page.goto(URL+"/example/morrow-studio/",wait_until="networkidle")
            # Original runtime has manual language selection, not system language detection.
            page.locator("#language-select").select_option(expected)
            expect(page.locator("html")).to_have_attribute("lang",expected)
            expect(page.locator("html")).to_have_attribute("data-theme",theme)
            expect(page.locator(".sidebar")).to_be_visible()
            expected_canvas = "#1d2521" if theme == "dark" else "#f5f5ef"
            assert page.locator("html").evaluate("(el) => getComputedStyle(el).getPropertyValue('--canvas').trim()") == expected_canvas
            page.reload(wait_until="networkidle")
            expect(page.locator("html")).to_have_attribute("lang",expected)
            page.screenshot(path=str(OUT/f"morrow-{locale}-{theme}-desktop.png"),full_page=True)
            page.locator(".sidebar [data-view='settings']").click()
            page.locator("[data-theme-choice='light']").click()
            expect(page.locator("html")).to_have_attribute("data-theme","light")
            page.locator("#settings-language").select_option("sv")
            expect(page.locator("html")).to_have_attribute("lang","sv")
            page.locator("#settings-language").select_option(expected)
            expect(page.locator("html")).to_have_attribute("lang",expected)
            page.locator("[data-theme-choice='system']").click()
            expect(page.locator("html")).to_have_attribute("data-theme",theme)
            page.locator(".sidebar [data-view='projects']").click()
            page.locator("[data-action='new-project']").first.click()
            expect(page.locator("#project-dialog")).to_be_visible()
            page.locator("#project-name").fill("EFDS smoke project")
            page.locator("#project-client").fill("Test")
            page.locator("#project-due").fill("2027-01-01")
            page.locator("#project-form button[type='submit']").click()
            expect(page.locator("#project-dialog")).not_to_be_visible()
            expect(page.get_by_text("EFDS smoke project",exact=True)).to_be_visible()
            for width in (375,768,1024,1920):
                page.set_viewport_size({"width":width,"height":900})
                page.wait_for_timeout(100)
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"),f"overflow {locale}/{theme}/{width}"
                if width==375: page.screenshot(path=str(OUT/f"morrow-{locale}-{theme}-mobile.png"),full_page=True)
            assert not errors, errors
            ctx.close()
            print(f"PASS {locale}/{theme}: original reference interaction + viewport smoke (not full compliance)")
    browser.close()
print("KNOWN_FAIL: original manual sidebar toggle and system language detection are absent; contrast deviations in QUALITY_REPORT.md. No full compliance claim.")

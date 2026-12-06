# Browser verification — harbor-inventory

EFDS 1.0.2-fix1, Windows, Edge 158.0.4370.61. Run `python tests/browser/candidates.py` with Playwright installed. Use `EFDS_BROWSER_CHANNEL=msedge` to select Edge and `EFDS_EVIDENCE_DIR` to override the screenshot directory.

- PASS — Four locales (zh-CN, en, ja, sv), each at 1280 × 850 in system light and 375 × 850 in system dark. Verified document language, resolved theme, no uncaught page errors and no horizontal page overflow.
- PASS — Overview totals, long unbroken item names at narrow width, inventory skip navigation, status filter, quantity sorting, dialog validation, add/edit, focus restoration, persistence after reload and settings navigation.
- Evidence — The test writes eight full-page PNGs named `harbor-inventory-<locale>-<theme>.png`. These are current observations without an approved baseline.
- NOT_TESTED — Screen reader output, complete contrast and keyboard audit, cross-engine behavior, owner aesthetic approval and visual regression against an approved baseline. Release gate undetermined.

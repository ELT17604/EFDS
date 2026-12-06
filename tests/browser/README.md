# Browser evidence

From the repository root install the pinned dependencies in tests/requirements.txt and run `python -m playwright install chromium`. Serve the repository with `python -m http.server 4173 --bind 127.0.0.1`, then run `python tests/browser/smoke.py` for Morrow. Run `python tests/browser/candidates.py` for Linen, Harbor and Gallery. The latter starts its own server.

The suites write PNGs under test-results. Review the screenshots alongside browser assertions. A full accessibility review also requires real assistive technology, input and platform checks under canonical §17 and §22.

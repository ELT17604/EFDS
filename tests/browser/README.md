# Browser evidence

Run from repository root:

```sh
python3 -m venv .venv
. .venv/bin/activate
pip install -r tests/requirements.txt
python -m playwright install chromium
python -m http.server 4173 --bind 127.0.0.1
# separate shell, same virtual environment:
python tests/browser/smoke.py
```

The script covers the restored original Morrow visual reference: system theme and manual locale selection, persisted language, expected original Canvas colors, visible desktop sidebar, dialog submission, narrow/wide overflow and screenshots to test-results/. It deliberately does not require the rejected Graphite rewrite. System locale detection, manual sidebar toggle, contrast and other deviations remain known failures under the full EFDS quality gate, not waived by smoke tests. Reduced motion is requested by the test context, not independently certified. Chromium only; do not claim full WCAG, native OS, human visual or cross-browser coverage. CI uploads evidence; manually inspect screenshots, run keyboard and assistive technology flows per canonical §17/§22. Never promote unreviewed screenshots to golden baselines.

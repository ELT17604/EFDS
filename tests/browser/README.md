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

The script covers initial/system and persisted theme, system locale/fallback and explicit locale, sidebar interaction, selected navigation, dialog submission, narrow/wide overflow and reduced motion, saves real screenshots to test-results/. Chromium only; do not claim full WCAG, native OS, human visual or cross-browser coverage. CI uploads evidence; manually inspect screenshots, run keyboard and assistive technology flows per canonical §17/§22. Never promote unreviewed screenshots to golden baselines.
